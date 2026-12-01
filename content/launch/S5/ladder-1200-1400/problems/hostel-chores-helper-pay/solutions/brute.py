import sys
from functools import lru_cache

# Tries every assignment: helper j takes nothing or any free chore he can do (bitmask of chores).
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
r = [int(x) for x in data[2:2 + n]]
p = [int(x) for x in data[2 + n:2 + 2 * n]]
s = [int(x) for x in data[2 + 2 * n:2 + 2 * n + m]]


@lru_cache(maxsize=None)
def best(j, used):
    if j == m:
        return 0
    res = best(j + 1, used)
    for i in range(n):
        if not used >> i & 1 and r[i] <= s[j]:
            res = max(res, p[i] + best(j + 1, used | 1 << i))
    return res


print(best(0, 0))
