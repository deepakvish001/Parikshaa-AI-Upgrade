import sys
from fractions import Fraction


def miss(A, y, c):
    return sum((v - sum(a * w for a, w in zip(row, c))) ** 2 for row, v in zip(A, y))


def smallest(A, y):
    # take away from y its share along each new direction, in exact fractions
    square, left = [], y[:]
    for j in range(len(A[0])):
        col = [row[j] for row in A]
        for q in square:
            f = sum(a * b for a, b in zip(col, q)) / sum(b * b for b in q)
            col = [a - f * b for a, b in zip(col, q)]
        if any(col):
            square.append(col)
            f = sum(a * b for a, b in zip(left, col)) / sum(b * b for b in col)
            left = [a - f * b for a, b in zip(left, col)]
    return sum(a * a for a in left)


def check(A, y, c, low):
    now = miss(A, y, c)
    if now - low < Fraction(1, 10 ** 9) * sum(v * v for v in y):
        return True, 0.0
    best = Fraction(0)
    for j in range(len(c)):
        # a parabola through three points: moves of -1, 0 and 1
        up, down = [c[:] for _ in range(2)]
        up[j] += 1
        down[j] -= 1
        p, q = miss(A, y, up), miss(A, y, down)
        bend, tilt = (p + q) / 2 - now, (p - q) / 2
        if bend > 0:
            best = max(best, tilt * tilt / (4 * bend))
    return False, float(best)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, k = [int(x) for x in data[at:at + 3]]
        at += 3
        A, y = [], []
        for _ in range(m):
            row = [Fraction(x) for x in data[at:at + n + 1]]
            at += n + 1
            A.append(row[:n])
            y.append(row[n])
        low = smallest(A, y)
        for _ in range(k):
            ok, saving = check(A, y, [Fraction(x) for x in data[at:at + n]], low)
            at += n
            print("%s %.6f" % ("yes" if ok else "no", saving))


main()
