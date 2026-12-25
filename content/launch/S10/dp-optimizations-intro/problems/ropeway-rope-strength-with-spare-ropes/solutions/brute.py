import sys


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    inf = 10**18
    hours = [0, 0] + [inf] * n
    for c in range(1, k + 1):
        new = [0, 0] + [inf] * n
        for m in range(2, n + 2):
            for p in range(1, m):
                worst = max(hours[p] + b, new[m - p] + a)
                if worst < new[m]:
                    new[m] = worst
        hours = new
    print(hours[n + 1])


main()
