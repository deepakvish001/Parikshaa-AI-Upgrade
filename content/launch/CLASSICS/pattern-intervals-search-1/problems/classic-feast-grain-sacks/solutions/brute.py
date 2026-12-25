import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    g = [int(x) for x in data[2:]]
    best = 10**9
    for pick in combinations(range(n), k):
        if all(b - a > 1 for a, b in zip(pick, pick[1:])):
            best = min(best, max(g[i] for i in pick))
    print(best)


main()
