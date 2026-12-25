import sys
from functools import lru_cache
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:2 + n])

    @lru_cache(maxsize=None)
    def solve(state):
        live = [i for i in range(n) if state[i] > 0]
        if not live:
            return 0
        best = 10**9
        for size in range(1, min(k, len(live)) + 1):
            for chosen in combinations(live, size):
                if n > 1 and any((i + 1) % n in chosen for i in chosen):
                    continue
                left = list(state)
                for i in chosen:
                    left[i] -= 1
                best = min(best, 1 + solve(tuple(left)))
        return best

    print(solve(a))


main()
