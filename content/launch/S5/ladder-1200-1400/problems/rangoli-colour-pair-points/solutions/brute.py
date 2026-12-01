import sys
from functools import lru_cache

# Tries every order of removals (memoised on the current strip). Only for short strips.
data = sys.stdin.read().split()
x, y = int(data[0]), int(data[1])
s = data[2]
sys.setrecursionlimit(10000)


@lru_cache(maxsize=None)
def best(t):
    res = 0
    for i in range(len(t) - 1):
        if t[i] == "R" and t[i + 1] == "G":
            res = max(res, x + best(t[:i] + t[i + 2:]))
        elif t[i] == "G" and t[i + 1] == "R":
            res = max(res, y + best(t[:i] + t[i + 2:]))
    return res


print(best(s))
