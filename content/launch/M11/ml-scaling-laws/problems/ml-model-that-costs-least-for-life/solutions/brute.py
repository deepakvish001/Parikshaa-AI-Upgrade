import sys
from decimal import Decimal, getcontext
import math

getcontext().prec = 40


def life_cost(E, A, al, B, be, L, T, u):
    r = L - E - A * (-al * u).exp()
    if r <= 0:
        return None
    d = ((B / r).ln() / be).exp()
    return u.exp() * (6 * d + 2 * T), d


def solve(E, A, al, B, be, L, T):
    lo = (A / (L - E)).ln() / al
    hi = lo + 80
    g = (Decimal(5).sqrt() - 1) / 2

    def f(u):
        v = life_cost(E, A, al, B, be, L, T, u)
        return Decimal("1e400") if v is None else v[0]

    a, b = lo, hi
    c, d = b - g * (b - a), a + g * (b - a)
    fc, fd = f(c), f(d)
    for _ in range(260):
        if fc < fd:
            b, d, fd = d, c, fc
            c = b - g * (b - a)
            fc = f(c)
        else:
            a, c, fc = c, d, fd
            d = a + g * (b - a)
            fd = f(d)
    return (a + b) / 2


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    ten = Decimal(10).ln()
    for i in range(t):
        E, A, al, B, be, L, T = [Decimal(x) for x in data[1 + 7 * i:8 + 7 * i]]
        u = solve(E, A, al, B, be, L, T)
        cost, d = life_cost(E, A, al, B, be, L, T, u)
        n = u.exp()
        u0 = (A * (al + be) / (be * (L - E))).ln() / al
        cost0 = life_cost(E, A, al, B, be, L, T, u0)[0]
        out = [u / ten, d.ln() / ten, cost.ln() / ten, 6 * n * d / cost, cost0 / cost - 1]
        print(" ".join("%.9f" % float(x) for x in out))


main()
