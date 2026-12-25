from math import gcd


def prime_powers(n):
    found = []
    p = 2
    while p * p <= n:
        if n % p == 0:
            e = 0
            while n % p == 0:
                n //= p
                e += 1
            found.append((p, e))
        p += 1 if p == 2 else 2
    if n > 1:
        found.append((n, 1))
    return found


def first_meet(m, a, b):
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
