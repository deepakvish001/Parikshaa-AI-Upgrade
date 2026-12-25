import sys


def main():
    data = sys.stdin.read().split()
    d = int(data[0])
    y = [int(v) for v in data[1:]]
    p = 998244353
    n = d + 1
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % p
    inv = [pow(f, p - 2, p) for f in fact] if n < 2000 else None
    if inv is None:
        inv = [1] * (n + 1)
        inv[n] = pow(fact[n], p - 2, p)
        for i in range(n, 0, -1):
            inv[i - 1] = inv[i] * i % p
    for x in (d + 2, d + 3):
        full = 1
        for i in range(1, n + 1):
            full = full * (x - i) % p
        ones = [0, 1] + [0] * (d + 3)
        for i in range(2, d + 4):
            ones[i] = p - (p // i) * ones[p % i] % p
        total = 0
        for i in range(1, n + 1):
            sign = -1 if (n - i) % 2 else 1
            total = (total + sign * y[i - 1] * full * ones[x - i] % p * inv[i - 1] % p * inv[n - i]) % p
        if total != y[x - 1]:
            print(x, total)
            return
    print(0, 0)


main()
