import sys


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for m in range(1, n + 1):
        for t in range(m):
            seen = [False] * m
            groups = 0
            for start in range(m):
                if not seen[start]:
                    groups += 1
                    at = start
                    while not seen[at]:
                        seen[at] = True
                        at = (at + t) % m
            total += pow(k, groups, 1000000007)
    print(total % 1000000007)


main()
