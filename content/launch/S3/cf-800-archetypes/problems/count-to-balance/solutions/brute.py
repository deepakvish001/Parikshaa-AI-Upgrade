import sys
from itertools import combinations

# Plainly correct for small n: try 0 changes, then every set of 1 change, then 2, ...
# and stop at the first number of changes that gives equal counts. -1 if none works.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    ans = -1
    for k in range(n + 1):
        for idx in combinations(range(n), k):
            cur = list(s)
            for i in idx:
                cur[i] = "G" if cur[i] == "R" else "R"
            if cur.count("R") == cur.count("G"):
                ans = k
                break
        if ans != -1:
            break
    lines.append(str(ans))
print("\n".join(lines))
