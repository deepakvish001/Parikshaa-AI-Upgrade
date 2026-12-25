import sys


def turn(a, b):
    dot = a[0] * b[0] + a[1] * b[1]
    cross = a[0] * b[1] - a[1] * b[0]
    part = Fraction(dot, abs(dot) + abs(cross))
    return 1 - part if cross >= 0 else 3 + part


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    p = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = None
    for i in range(n):
        need = sorted(turn(p[i], q) for q in p)[k - 1]
        if best is None or need < best[0]:
            best = (need, i + 1)
    print(best[1])


from fractions import Fraction

main()
