import sys
from itertools import combinations


def main():
    n, m, t = map(int, sys.stdin.read().split())
    total = sum(range(1, n + 1))
    for size in range(n + 1):
        for chosen in combinations(range(1, n + 1), size):
            if (total - 2 * sum(chosen)) % m == t:
                print(size)
                if size:
                    print(*chosen)
                return
    print(-1)


main()
