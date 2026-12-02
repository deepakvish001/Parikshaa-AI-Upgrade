import sys

# Mistake: does not put the balance 0 "before sack 1" into the map, so a fair stretch that starts
# at sack 1 (balance back to 0) is never counted.
data = sys.stdin.buffer.read().split()
n = int(data[0])
seen = {}
bal = 0
ans = 0
for i in range(1, n + 1):
    x = int(data[i])
    bal += x if i % 2 == 1 else -x
    ans += seen.get(bal, 0)
    seen[bal] = seen.get(bal, 0) + 1
print(ans)
