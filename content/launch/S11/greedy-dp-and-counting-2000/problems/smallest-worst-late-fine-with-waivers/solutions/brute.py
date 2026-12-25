import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    files = [tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(n)]
    best = None
    for waived in range(k + 1):
        for gone in combinations(range(n), waived):
            left = [files[i] for i in range(n) if i not in gone]
            end = sum(f[0] for f in left)
            worst = 0
            while left:
                pick = min(left, key=lambda f: f[2] * max(0, end - f[1]))
                worst = max(worst, pick[2] * max(0, end - pick[1]))
                end -= pick[0]
                left.remove(pick)
            if best is None or worst < best:
                best = worst
    print(best)


main()
