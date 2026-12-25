def primes_of(n):
    found = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            found.append(d)
            while n % d == 0:
                n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        found.append(n)
    return found


def totient(n):
    result = n
    for q in primes_of(n):
        result -= result // q
    return result


def rota_key(m, x):
    # Return [-1], or [number of full keys, first full key from x].
    # TODO: your code here
    return [-1]


def main():
    # read the input, solve, print
    pass


import math
main()
