import sys

# Wrong: keeps every bit that at least k packets have on its own. The k packets for 1 bit
# need not be the same k packets as for another bit, so the result can be too large.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = 0
for b in range(30):
    if sum((v >> b) & 1 for v in a) >= k:
        ans |= 1 << b
print(ans)
