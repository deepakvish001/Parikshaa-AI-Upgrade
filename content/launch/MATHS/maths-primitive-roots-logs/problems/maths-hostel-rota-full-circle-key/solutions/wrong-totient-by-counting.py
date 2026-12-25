import sys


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
    ps = primes_of(m)
    cyclic = m in (2, 4) or (len(ps) == 1 and ps[0] > 2) or (len(ps) == 2 and ps[0] == 2 and m % 4 != 0)
    res = [-1]
    if cyclic:
        n = sum(1 for v in range(1, m) if math.gcd(v, m) == 1)
        qs = primes_of(n)
        g = x
        while math.gcd(g, m) != 1 or any(pow(g, n // q, m) == 1 for q in qs):
            g = g + 1 if g + 1 < m else 1
        res = [totient(n), g]
    return res  # viz: done


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*rota_key(int(data[2 * i + 1]), int(data[2 * i + 2])))


import math
main()
