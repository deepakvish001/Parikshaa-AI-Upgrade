import sys


def inside(px, p):
    hits = 0
    for i in range(len(p)):
        (ax, ay), (bx, by) = p[i - 1], p[i]
        if ay == 0 and by == 0 and min(ax, bx) <= px <= max(ax, bx):
            return False
        if (ay > 0) != (by > 0):
            cut = ax + Fraction((0 - ay) * (bx - ax), by - ay)
            if cut == px:
                return False
            if cut > px:
                hits += 1
    return hits % 2 == 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    p = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    marks = set()
    for i in range(n):
        (ax, ay), (bx, by) = p[i - 1], p[i]
        if by == 0:
            marks.add(Fraction(bx))
        if ay * by < 0:
            marks.add(ax + Fraction((0 - ay) * (bx - ax), by - ay))
    marks = sorted(marks)
    pieces = 1
    for left, right in zip(marks, marks[1:]):
        if inside((left + right) / 2, p):
            pieces += 1
    print(pieces)


from fractions import Fraction

main()
