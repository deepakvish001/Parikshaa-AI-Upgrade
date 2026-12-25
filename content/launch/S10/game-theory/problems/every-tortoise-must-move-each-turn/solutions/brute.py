import sys
from functools import lru_cache
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[:3]
    out = [[] for _ in range(n + 1)]
    at = 3
    for _ in range(m):
        out[data[at]].append(data[at + 1])
        at += 2

    @lru_cache(maxsize=None)
    def solve(beds):
        results = [solve(tuple(sorted(move))) for move in product(*(out[b] for b in beds))]
        good = [t for win, t in results if not win]
        if good:
            return True, 1 + min(good)
        if results:
            return False, 1 + max(t for _, t in results)
        return False, 0

    for _ in range(q):
        k = data[at]
        beds = tuple(sorted(data[at + 1:at + 1 + k]))
        at += k + 1
        win, turns = solve(beds)
        print("Asha" if win else "Bharat", turns)


main()
