import sys
from math import gcd


def lcm_of(values):
    out = 1
    for v in values:
        out = out // gcd(out, v) * v
    return out


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    whole = lcm_of(a)
    best, machine = 0, 0
    for i in range(n):
        value = whole // lcm_of(a[:i] + a[i + 1:])
        if value > best:
            best, machine = value, i + 1
    print(machine, best)


main()
