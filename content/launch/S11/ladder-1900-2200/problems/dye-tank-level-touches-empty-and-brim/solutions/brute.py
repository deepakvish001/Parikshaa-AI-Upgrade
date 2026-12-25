import sys


def main():
    n, h, s, e = map(int, sys.stdin.read().split())
    ways = {(s, (s == 0) | 2 * (s == h)): 1}
    for _ in range(n):
        after = {}
        for (level, flag), w in ways.items():
            for to in (level - 1, level + 1):
                if 0 <= to <= h:
                    key = (to, flag | (to == 0) | 2 * (to == h))
                    after[key] = (after.get(key, 0) + w) % 1000000007
        ways = after
    print(ways.get((e, 3), 0))


main()
