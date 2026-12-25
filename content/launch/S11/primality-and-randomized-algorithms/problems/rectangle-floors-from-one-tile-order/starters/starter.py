from math import isqrt

def is_prime(n):
    bases = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    if n < 2:
        return False
    for p in bases:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in bases:
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def primes_up_to(limit):
    mark = bytearray([1]) * (limit + 1)
    mark[0:2] = b"\0\0"
    for p in range(2, isqrt(limit) + 1):
        if mark[p]:
            mark[p * p::p] = bytes(len(range(p * p, limit + 1, p)))
    return [p for p in range(limit + 1) if mark[p]]


PRIMES = primes_up_to(10 ** 6)


def floor_shapes(n):
    # Return (number of shapes, number of unbroken shapes).
    # TODO: your code here
    return 0, 0


def main():
    # read the input, solve, print
    pass


main()
