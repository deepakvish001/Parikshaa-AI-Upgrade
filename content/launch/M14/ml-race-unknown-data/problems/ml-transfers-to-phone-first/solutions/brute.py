import sys
import math
from bisect import bisect_left


def suspicion(rows, bad, later):
    n, parts = len(rows), 8
    total = [0.0] * len(later)
    for j in range(len(rows[0])):
        ladder = sorted(row[j] for row in rows)

        def part(row):
            return min(parts - 1, bisect_left(ladder, row[j]) * parts // n)

        count = [[1.0] * parts, [1.0] * parts]
        for row, y in zip(rows, bad):
            count[y][part(row)] += 1
        fine, ill = sum(count[0]), sum(count[1])
        value = [math.log(count[1][p] / ill * fine / count[0][p]) for p in range(parts)]
        for i, row in enumerate(later):
            total[i] += value[part(row)]
    return total


def main():
    lines = [row.split() for row in sys.stdin.read().strip().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        _, _, d, n, m, _, _ = map(int, lines[at])
        at += 1
        old = lines[at:at + n]
        at += n
        later = [list(map(float, row)) for row in lines[at:at + m]]
        at += m
        print(" ".join("%.6f" % s for s in suspicion([list(map(float, row[:d])) for row in old], [int(row[d]) for row in old], later)))


main()
