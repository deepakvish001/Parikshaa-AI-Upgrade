import sys


MOD = 1000000007
TOP = 1000001
fact = [1] * TOP
inv_fact = [1] * TOP
inverse = [1] * TOP


def build():
    for i in range(2, TOP):
        inverse[i] = (MOD - MOD // i) * inverse[MOD % i] % MOD
        fact[i] = fact[i - 1] * i % MOD
        inv_fact[i] = inv_fact[i - 1] * inverse[i] % MOD


def choose(a, b):
    if b < 0 or b > a:
        return 0
    return fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD


def count_rings(n, m, b):
    f = 1
    for i in range(1, n + 1):
        f = f * i % MOD
    if m == 0:
        return 1 if b == 0 else 0
    if m == n:
        return 1 if b == 1 else 0
    if b == 0:
        return 0
    return n * inverse[b] % MOD * choose(m - 1, b - 1) % MOD * choose(n - m - 1, b - 1) % MOD


def main():
    build()
    data = list(map(int, sys.stdin.read().split()))
    answers = []
    for j in range(data[0]):
        n, m, b = data[1 + 3 * j : 4 + 3 * j]
        answers.append(count_rings(n, m, b))  # viz: ask
    print("\n".join(map(str, answers)))


main()
