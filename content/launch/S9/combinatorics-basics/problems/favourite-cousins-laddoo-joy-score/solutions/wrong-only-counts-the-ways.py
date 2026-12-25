import sys


MOD = 1000000007
TOP = 2000001
fact = [1] * TOP
inv_fact = [1] * TOP


def build():
    for i in range(2, TOP):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact[TOP - 1] = pow(fact[TOP - 1], MOD - 2, MOD)
    for i in range(TOP - 1, 2, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD


def total_joy(n, k, m):
    top, take = n - m + k - 1, k - 1
    if top < 0:
        return 0
    if take > top:
        return 0
    return fact[top] * inv_fact[take] % MOD * inv_fact[top - take] % MOD


def main():
    build()
    data = list(map(int, sys.stdin.read().split()))
    answers = []
    for j in range(data[0]):
        n, k, m = data[1 + 3 * j : 4 + 3 * j]
        answers.append(total_joy(n, k, m))  # viz: ask
    print("\n".join(map(str, answers)))


main()
