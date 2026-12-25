import sys


def main():
    from functools import lru_cache
    sys.setrecursionlimit(20000)
    data = [int(v) for v in sys.stdin.read().split()]

    @lru_cache(maxsize=None)
    def walk(left, teams):
        if left == 0:
            return teams * teams
        total = teams * walk(left - 1, teams) if teams else 0
        return (total + walk(left - 1, teams + 1)) % 1000000007

    for n in data[1:]:
        print(walk(n, 0))


main()
