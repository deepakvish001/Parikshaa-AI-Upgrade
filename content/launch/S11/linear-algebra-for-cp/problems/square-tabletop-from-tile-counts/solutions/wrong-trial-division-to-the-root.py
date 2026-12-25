import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    column = {}
    pivots = {}
    for text in data[1:1 + n]:
        x = int(text)
        parity = {}
        d = 2
        while d * d <= x:
            while x % d == 0:
                x //= d
                parity[d] = parity.get(d, 0) ^ 1
            d += 1
        if x > 1:
            parity[x] = parity.get(x, 0) ^ 1
        row = 0
        for q, odd in parity.items():
            if odd:
                row |= 1 << column.setdefault(q, len(column))
        while row:
            top = row.bit_length()
            if top not in pivots:
                pivots[top] = row
                break
            row ^= pivots[top]
    print((pow(2, n - len(pivots), 1000000007) - 1) % 1000000007)


main()
