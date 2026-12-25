import sys
from functools import lru_cache
from itertools import combinations


def solve(n, c):
    pairs = list(combinations(range(n), 2))
    if not pairs:
        return 0
    if n > 7:
        raise SystemExit("too large for the brute")
    rounds = []
    for size in range(1, min(c, len(pairs)) + 1):
        for group in combinations(range(len(pairs)), size):
            towers = [t for i in group for t in pairs[i]]
            if len(towers) == len(set(towers)):
                rounds.append(sum(1 << i for i in group))
    full = (1 << len(pairs)) - 1
    seen = {0}
    frontier = [0]
    steps = 0
    while full not in seen:
        steps += 1
        following = []
        for state in frontier:
            left = full & ~state
            low = left & -left
            for mask in rounds:
                if mask & low:
                    new = state | mask
                    if new not in seen:
                        seen.add(new)
                        following.append(new)
        frontier = following
    return steps


solve = lru_cache(maxsize=None)(solve)
data = sys.stdin.read().split()
for i in range(int(data[0])):
    print(solve(int(data[1 + 2 * i]), int(data[2 + 2 * i])))
