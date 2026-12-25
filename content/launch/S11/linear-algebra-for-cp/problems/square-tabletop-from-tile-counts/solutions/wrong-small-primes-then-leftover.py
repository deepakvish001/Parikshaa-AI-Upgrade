import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    limit = 10**6
    sieve = bytearray([1]) * (limit + 1)
    primes = []
    for d in range(2, limit + 1):
        if sieve[d]:
            primes.append(d)
            for k in range(d * d, limit + 1, d):
                sieve[k] = 0
    column = {}
    pivots = {}
    for text in data[1:1 + n]:
        x = int(text)
        parity = {}
        for d in primes:
            while x % d == 0:
                x //= d
                parity[d] = parity.get(d, 0) ^ 1
        r = int(x ** 0.5 + 0.5)
        if x > 1 and r * r != x:
            parity[x] = parity.get(x, 0) ^ 1
        row = 0
        for d, odd in parity.items():
            if odd:
                row |= 1 << column.setdefault(d, len(column))
        while row:
            top = row.bit_length()
            if top not in pivots:
                pivots[top] = row
                break
            row ^= pivots[top]
    print((pow(2, n - len(pivots), 1000000007) - 1) % 1000000007)


main()
