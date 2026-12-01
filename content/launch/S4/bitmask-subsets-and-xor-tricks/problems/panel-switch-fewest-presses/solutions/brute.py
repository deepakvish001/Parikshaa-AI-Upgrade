import sys
from itertools import combinations

# Plainly correct: for each target, try groups of 0 switches, then 1, then 2, ... and stop at
# the first size where some group flips exactly the target lights.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
s = [int(x) for x in data[3:3 + n]]
out = []
for t in data[3 + n:3 + n + q]:
    t = int(t)
    ans = -1
    for size in range(n + 1):
        for group in combinations(range(n), size):
            x = 0
            for j in group:
                x ^= s[j]
            if x == t:
                ans = size
                break
        if ans >= 0:
            break
    out.append(ans)
print("\n".join(map(str, out)))
