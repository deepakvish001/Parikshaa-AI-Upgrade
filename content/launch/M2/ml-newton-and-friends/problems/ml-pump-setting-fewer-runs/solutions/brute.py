import sys


def chord(f, x0, x1, tol, limit):
    book = [(x0, f(x0)), (x1, f(x1))]
    while True:
        (a, fa), (b, fb) = book[-2:]
        if abs(fb) <= tol:
            return b, "found", len(book)
        if len(book) >= limit:
            return b, "spent", len(book)
        if abs(fb - fa) <= 1e-9:
            return b, "flat", len(book)
        c = (a * fb - b * fa) / (fb - fa)
        book.append((c, f(c)))


def tangent(f, slope, x, tol, limit):
    book = [f(x)]
    while abs(book[-1]) > tol:
        if len(book) >= limit:
            return x, "spent", len(book)
        miss = book[-1]
        book.append(slope(x))
        if abs(book[-1]) <= 1e-9:
            return x, "flat", len(book)
        if len(book) >= limit:
            return x, "spent", len(book)
        x -= miss / book[-1]
        book.append(f(x))
    return x, "found", len(book)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        x0, x1, tol = map(float, data[at + 1:at + 4])
        limit = int(data[at + 4])
        at += 5
        c = [float(v) for v in data[at:at + m + 1]]
        at += m + 1

        def f(x):
            return sum(k * x ** i for i, k in enumerate(c))

        def slope(x):
            return sum(i * k * x ** (i - 1) for i, k in enumerate(c) if i)

        print("%.9f %s %d" % chord(f, x0, x1, tol, limit))
        print("%.9f %s %d" % tangent(f, slope, x1, tol, limit))


main()
