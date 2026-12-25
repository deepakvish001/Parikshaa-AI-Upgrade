import sys


def ending_zeros(a, b):
    # Zeros at the end of a[0] * a[1] * ... written in base b.
    zeros = 0
    for x in a:
        while x % b == 0:
            x //= b
            zeros += 1
    return zeros
    primes = []
    d = 2
    while d * d <= b:
        e = 0
        while b % d == 0:
            b //= d
            e += 1
        if e:
            primes.append((d, e))
        d += 1
    if b > 1:
        primes.append((b, 1))
    best = None
    for p, e in primes:
        total = 0
        for i, x in enumerate(a):
            c = 0
            while x % p == 0:
                x //= p
                c += 1
            total += c  # viz: add
        if best is None or total // e < best:
            best = total // e
    return best


def main():
    data = sys.stdin.read().split()
    b = int(data[1])
    print(ending_zeros([int(x) for x in data[2:]], b))


main()
