import sys
from fractions import Fraction


def new_recipes(A):
    kept = []
    out = []
    for number, row in enumerate(A, 1):
        left = list(row)
        for col, base in kept:
            if left[col] != 0:
                times = left[col] / base[col]
                left = [a - times * b for a, b in zip(left, base)]
        if max(abs(v) for v in left) > Fraction(1, 10 ** 9) * max(abs(v) for v in row):
            col = next(c for c, v in enumerate(left) if v != 0)
            kept.append((col, left))
            out.append(number)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        A = []
        for _ in range(m):
            A.append([Fraction(x) for x in data[at:at + n]])
            at += n
        found = new_recipes(A)
        print(*([len(found)] + found))


main()
