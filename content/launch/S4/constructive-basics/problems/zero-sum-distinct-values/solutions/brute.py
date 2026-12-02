import sys
from itertools import combinations

# Plainly correct for small n: try every set of n different non-zero values from -n..n and print
# the first whose sum is 0. If an answer exists at all, one exists inside -n..n (for example
# 1, 2, -3 and pairs), so trying this range is enough; for n = 1 no set works and we print -1.
data = sys.stdin.read().split()
t = int(data[0])
res = []
for tc in range(1, t + 1):
    n = int(data[tc])
    pool = [v for v in range(-n, n + 1) if v != 0]
    found = None
    for comb in combinations(pool, n):
        if sum(comb) == 0:
            found = comb
            break
    res.append(" ".join(map(str, found)) if found else "-1")
print("\n".join(res))
