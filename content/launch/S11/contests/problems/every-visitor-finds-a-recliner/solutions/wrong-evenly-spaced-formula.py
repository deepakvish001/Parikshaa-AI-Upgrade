import sys


MOD = 1000000007


def count_choices(p):
    n = len(p)
    factorial = [1] * (n + 1)
    inverse = [1] * (n + 1)
    for i in range(2, n + 1):
        factorial[i] = factorial[i - 1] * i % MOD
        inverse[i] = -(MOD // i) * inverse[MOD % i] % MOD
    share = [1] * (n + 1)
    for i in range(2, n + 1):
        share[i] = share[i - 1] * inverse[i] % MOD
    a, d = p[0], p[1] - p[0] if n > 1 else 0
    return a * pow(a + n * d, n - 1, MOD) % MOD
    b = [1] + [0] * n
    for k in range(1, n + 1):
        u = MOD - p[n - k]
        power, part = 1, 0
        for m in range(1, k + 1):
            power = power * u % MOD
            part = (part + power * share[m] % MOD * b[k - m]) % MOD  # viz: term
        b[k] = (MOD - part) % MOD
    return b[n] * factorial[n] % MOD


def main():
    data = sys.stdin.read().split()
    print(count_choices(list(map(int, data[1:]))))


main()
