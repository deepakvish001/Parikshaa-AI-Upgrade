import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    pts = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = 0
    for keep in combinations(range(n), n - k):
        low = min((pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2 for a, b in combinations(keep, 2))
        best = max(best, low)
    print(best)


main()
