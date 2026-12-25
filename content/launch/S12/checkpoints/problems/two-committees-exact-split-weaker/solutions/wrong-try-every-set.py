import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    f, r = d[2::2], d[3::2]
    all_r = sum(r)
    best = 0
    for chosen in combinations(range(n), k):
        first = sum(f[i] for i in chosen)
        second = all_r - sum(r[i] for i in chosen)
        best = max(best, min(first, second))
    print(best)


main()
