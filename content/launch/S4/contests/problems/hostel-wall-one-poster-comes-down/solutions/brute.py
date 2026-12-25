import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    R, C, k = next(data), next(data), next(data)
    posters = [(next(data), next(data), next(data), next(data)) for _ in range(k)]
    best, who = -1, 0
    for gone in range(k):
        covered = set()
        for i in range(k):
            if i == gone:
                continue
            r1, c1, r2, c2 = posters[i]
            for r in range(r1, r2 + 1):
                for c in range(c1, c2 + 1):
                    covered.add((r, c))
        bare = R * C - len(covered)
        if bare > best:
            best, who = bare, gone + 1
    print(best, who)


main()
