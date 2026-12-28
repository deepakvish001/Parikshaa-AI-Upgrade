import sys
from decimal import Decimal, getcontext

getcontext().prec = 70


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        clean = []
        for j in range(n):
            a = [Decimal(data[at + i * n + j]) for i in range(m)]
            rest = a
            for q in clean:
                f = sum(x * y for x, y in zip(a, q))
                rest = [x - f * y for x, y in zip(rest, q)]
            size = sum(x * x for x in rest).sqrt()
            clean.append([x / size for x in rest])
        at += m * n
        for i in range(m):
            print(" ".join("%.15f" % float(q[i]) for q in clean))


main()
