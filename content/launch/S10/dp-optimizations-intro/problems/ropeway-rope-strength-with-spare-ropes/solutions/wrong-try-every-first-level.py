import sys


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    hours = [[0, 0] for _ in range(k + 1)]
    for m in range(2, n + 2):
        hours[0].append(10**18)
        for c in range(1, k + 1):
            best = 10**18
            for p in range(1, m):
                worst = max(hours[c - 1][p] + b, hours[c][m - p] + a)
                if worst < best:
                    best = worst
            hours[c].append(best)
    print(hours[k][n + 1])


main()
