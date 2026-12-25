import sys


def square_selections(a):
    base = []
    found = set()
    for i, x in enumerate(a):
        for y in a[i + 1:]:
            found.add(gcd(x, y))
    for d in sorted(found) + sorted(a):
        for b in base:
            while d % b == 0 and b > 1:
                d //= b
        if d > 1:
            base.append(d)
    todo = []
    while todo:
        x = todo.pop()
        if x == 1:
            continue
        for i, b in enumerate(base):
            g = gcd(x, b)
            if g > 1:
                base.pop(i)
                todo += [g, b // g, x // g]  # viz: split
                break
        else:
            base.append(x)
    columns = [b for b in base if isqrt(b) ** 2 != b]
    pivots = {}
    for x in a:
        row = 0
        for k, b in enumerate(columns):
            while x % b == 0:
                x //= b
                row ^= 1 << k
        while row:  # viz: row
            top = row.bit_length()
            if top not in pivots:
                pivots[top] = row
                break
            row ^= pivots[top]
    return (pow(2, len(a) - len(pivots), 1000000007) - 1) % 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(square_selections([int(x) for x in data[1:1 + n]]))


from math import gcd, isqrt

main()
