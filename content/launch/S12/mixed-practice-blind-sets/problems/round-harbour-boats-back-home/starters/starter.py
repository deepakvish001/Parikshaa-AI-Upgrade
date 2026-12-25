from math import gcd


def primes_of(x):
    found = []
    p = 2
    while p * p <= x:
        k = 0
        while x % p == 0:
            x //= p
            k += 1
        if k:
            found.append((p, k))
        p += 1 if p == 2 else 2
    if x > 1:
        found.append((x, 1))
    return found


def lucky_total(n, a, D):
    # Return the number of lamps over D evenings modulo 1000000007.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
