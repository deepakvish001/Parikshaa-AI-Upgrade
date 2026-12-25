import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    rows = [tuple(int(v) for v in data[2 + 3 * i : 5 + 3 * i]) for i in range(n)]
    best = None
    for rest in combinations(range(1, n), k - 1):
        wells = {0, *rest}
        total, at = 0, 0
        for i, (x, w, d) in enumerate(rows):
            if i in wells:
                at = x
                total += d
            total += w * (x - at)
        if best is None or total < best:
            best = total
    print(best)


main()
