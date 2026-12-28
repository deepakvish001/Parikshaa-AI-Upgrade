import sys
from decimal import Decimal, getcontext

getcontext().prec = 80


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g, m = int(data[at]), int(data[at + 1])
        at += 2
        c = [int(x) for x in data[at:at + g]]
        w = [int(x) for x in data[at + g:at + 2 * g]]
        at += 2 * g
        whole = sum(x * y for x, y in zip(c, w))
        seen = once = Decimal(0)
        for many, weight in zip(c, w):
            if m == 0 or weight == 0:
                continue
            p = Decimal(weight) / Decimal(whole)
            miss = 1 - p
            if miss == 0:
                seen += many
                once += many if m == 1 else 0
                continue
            seen += many * (1 - miss ** m)
            once += many * m * p * miss ** (m - 1)
        print("%.9e %.9e" % (seen, once))


main()
