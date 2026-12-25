import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    rows = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    free = [i for i in range(n) if rows[i][2] == 0]
    best = n
    for size in range(min(k, len(free)) + 1):
        for gone in combinations(free, size):
            left = [rows[i] for i in range(n) if i not in gone]
            peak = 0
            for s, _, _ in left:
                peak = max(peak, sum(1 for x, y, _ in left if x <= s < y))
            best = min(best, peak)
    print(best)


main()
