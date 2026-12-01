import sys
from functools import lru_cache
from itertools import combinations

# Brute force: try every way to choose 2..k lumps for the next press, on the sorted tuple of
# weights, and remember the best cost for each tuple. Only for tiny inputs.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = tuple(sorted(int(x) for x in data[2:2 + n]))


@lru_cache(maxsize=None)
def best(lumps):
    if len(lumps) == 1:
        return 0
    res = None
    idx = range(len(lumps))
    for size in range(2, min(k, len(lumps)) + 1):
        seen = set()
        for pick in combinations(idx, size):
            chosen = tuple(lumps[i] for i in pick)
            if chosen in seen:
                continue
            seen.add(chosen)
            s = sum(chosen)
            rest = [lumps[i] for i in idx if i not in pick] + [s]
            c = s + best(tuple(sorted(rest)))
            if res is None or c < res:
                res = c
    return res


print(best(w))
