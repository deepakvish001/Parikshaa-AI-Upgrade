import sys


MOD = 998244353


def transform(a):
    size, h = len(a), 1
    while h < size:
        for i in range(0, size, 2 * h):
            x, y = a[i:i + h], a[i + h:i + 2 * h]
            a[i:i + h] = [(u + v) % MOD for u, v in zip(x, y)]
            a[i + h:i + 2 * h] = [(u - v) % MOD for u, v in zip(x, y)]
        h *= 2


def stamp_counts(m, k, code):
    # Return a list of 2^m counts modulo 998244353.
    code = sorted(set(code))
    n, size = len(code), 1 << m
    f = [0] * size
    for c in code:
        f[c] += 1
    transform(f)
    bits = bin(k - 1)[2:]
    known = {}
    res = [0] * size
    for s in range(size):
        sign = f[s] if f[s] <= n else f[s] - MOD
        if sign not in known:
            a, b, q = 0, 1, n - 1
            for bit in bits:
                a, b = a * (2 * b - sign * a) % MOD, (b * b - q * a * a) % MOD
                if bit == "1":
                    a, b = b, (sign * b - q * a) % MOD
            known[sign] = (sign * b - n * a) % MOD
        res[s] = known[sign]  # viz: index
    transform(res)
    share = pow(size, MOD - 2, MOD)
    return [v * share % MOD for v in res]


def main():
    data = sys.stdin.read().split()
    m, n, k = int(data[0]), int(data[1]), int(data[2])
    code = list(map(int, data[3:3 + n]))
    print(*stamp_counts(m, k, code))


main()
