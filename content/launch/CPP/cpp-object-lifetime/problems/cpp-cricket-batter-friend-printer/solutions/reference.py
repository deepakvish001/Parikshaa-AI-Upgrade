import sys
from fractions import Fraction


def show(p):
    name, runs, balls = p
    return f"{name} {runs}({balls}) sr={runs * 100 // balls if balls else 0}"


def rate(p):
    return Fraction(p[1], p[2]) if p[2] else Fraction(0)


def main():
    t = iter(sys.stdin.read().split())
    n, q = int(next(t)), int(next(t))
    ps = []
    for _ in range(n):
        name = next(t)
        runs = int(next(t))
        ps.append([name, runs, int(next(t))])
    for _ in range(q):
        c = next(t)
        i = int(next(t)) - 1
        if c == "s":
            print(show(ps[i]))
            continue
        x = int(next(t))
        if c == "b":
            ps[i][1] += x
            ps[i][2] += 1
        elif c == "f":
            a, b = ps[i], ps[x - 1]
            print(show(b if rate(b) > rate(a) else a))
        else:
            print(show(ps[i]) + " vs " + show(ps[x - 1]))


main()
