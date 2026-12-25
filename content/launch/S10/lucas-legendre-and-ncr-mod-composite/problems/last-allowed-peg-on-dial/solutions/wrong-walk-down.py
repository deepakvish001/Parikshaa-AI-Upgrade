import sys


def last_peg(n, K, p, fact, inv):
    top = 1
    while top * p <= n:
        top *= p
    k = K
    while True:
        x, y = k, n
        while x and x % p <= y % p:
            x //= p
            y //= p
        if x == 0:
            break
        k -= 1
    x, y, mark = k, n, 1
    while y:
        a, d = y % p, x % p
        mark = mark * fact[a] % p * inv[d] % p * inv[a - d] % p
        x //= p
        y //= p
    return k, mark
    tight = True
    while top:
        a, b = n // top % p, K // top % p
        d = min(a, b) if tight else a
        if d < b:
            tight = False
        mark = mark * fact[a] % p * inv[d] % p * inv[a - d] % p
        k += d * top  # viz: digit
        top //= p
    return k, mark


def main():
    data = sys.stdin.read().split()
    t, p = int(data[0]), int(data[1])
    fact = [1] * p
    for i in range(1, p):
        fact[i] = fact[i - 1] * i % p
    inv = [1] * p
    inv[p - 1] = pow(fact[p - 1], p - 2, p)
    for i in range(p - 1, 0, -1):
        inv[i - 1] = inv[i] * i % p
    for i in range(t):
        print(*last_peg(int(data[2 + 2 * i]), int(data[3 + 2 * i]), p, fact, inv))


main()
