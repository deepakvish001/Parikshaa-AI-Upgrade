import sys


def up(a, b):
    return -(-a // b)


def bill(L, d, f, V, T, cap, k, g, z):
    numbers = d * len(range(0, V, k)) + d
    stored = 0
    for _ in range(L):
        for rows, cols in [(d, d)] * 4 + [(d, f)] * 2:
            numbers += rows * (cols // k)
        numbers += d + d
        for width in (d, d):
            stored += T * width
        for width in (d, d, d, f):
            stored += T * (width // k)
    mine = len(range(0, numbers, g))
    fixed = 0
    for size, shared_from in ((2, 3), (2, 2), (4, 1), (4, 1), (4, 1)):
        fixed += size * (mine if z >= shared_from else numbers)
    each = 2 * stored
    step = 1
    while fixed + step * each <= cap:
        step *= 2
    rows = 0
    while step:
        if fixed + (rows + step) * each <= cap:
            rows += step
        step //= 2
    return fixed, each, rows


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        L, d, f, V, T, cap, m = data[at:at + 7]
        at += 7
        best = None
        for i in range(m):
            k, g, z = data[at:at + 3]
            at += 3
            fixed, each, rows = bill(L, d, f, V, T, cap, k, g, z)
            print(fixed, each, rows)
            if rows > 0:
                key = (-rows * g, k * g, i + 1)
                if best is None or key < best:
                    best = key
        print(best[2] if best else 0)


main()
