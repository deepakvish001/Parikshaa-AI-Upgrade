import sys
import itertools


def main():
    data = sys.stdin.read().split()
    b, n = int(data[0]), int(data[1])
    shots = [int(v) for v in data[2:2 + n]]
    table = {}
    m = 0
    while any(v not in table for v in shots):
        m += 1
        for setting in itertools.product(range(b), repeat=m):
            value = sum(d * (-b) ** i for i, d in enumerate(setting))
            table[value] = setting
    old = []
    total = 0
    for v in shots:
        new = table[v]
        for a, c in itertools.zip_longest(old, new, fillvalue=0):
            total += abs(a - c)
        old = new
    print(total)


main()
