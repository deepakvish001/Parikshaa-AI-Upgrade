import sys

# Bug: finds the best AND correctly, but counts only the masks equal to it. A pair of masks with extra
# bits, like 13 & 14 = 12, also reaches 12, and those pairs are missed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = 0
cand = a
for b in range(29, -1, -1):
    withb = [x for x in cand if (x >> b) & 1]
    if len(withb) >= 2:
        cand = withb
        ans |= 1 << b
c = sum(1 for x in a if x == ans)
print(ans, c * (c - 1) // 2)
