import sys
from fractions import Fraction


def area(points):
    total = 0
    i = 0
    while i + 1 < len(points):
        x, h = points[i]
        best, pick = None, i + 1
        for j in range(i + 1, len(points)):
            slope = Fraction(points[j][1] - h, points[j][0] - x)
            if best is None or slope >= best:
                best, pick = slope, j
        total += (points[pick][0] - x) * (points[pick][1] + h)
        i = pick
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    points = list(zip(data[1::2], data[2::2]))
    answers = []
    for gone in range(1, len(points) - 1):
        answers.append((area(points[:gone] + points[gone + 1:]), gone + 1))
    value, pole = min(answers)
    print(pole, value)


main()
