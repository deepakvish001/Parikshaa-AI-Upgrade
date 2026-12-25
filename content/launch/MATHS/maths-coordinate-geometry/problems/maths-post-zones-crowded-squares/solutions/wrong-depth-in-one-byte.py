import sys


def crowded_area(n, k, zones):
    # zones[i] is (x1, y1, x2, y2). Return (crowded area, largest depth).
    width = max(z[2] for z in zones) + 1
    height = max(z[3] for z in zones) + 1
    diff = [[0] * width for _ in range(height)]
    for x1, y1, x2, y2 in zones:
        diff[y1][x1] += 1  # viz: mark
        diff[y1][x2] -= 1
        diff[y2][x1] -= 1
        diff[y2][x2] += 1
    area, deepest = 0, 0
    above = [0] * width
    for row in diff:
        above = list(map(add, above, accumulate(row)))
        low = [d % 256 for d in above]
        area += sum(1 for d in low if d >= k)
        deepest = max(deepest, max(low))
    return area, deepest


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    v = [int(t) for t in data[2:]]
    zones = [tuple(v[4 * i:4 * i + 4]) for i in range(n)]
    print(*crowded_area(n, k, zones))


from itertools import accumulate
from operator import add
main()
