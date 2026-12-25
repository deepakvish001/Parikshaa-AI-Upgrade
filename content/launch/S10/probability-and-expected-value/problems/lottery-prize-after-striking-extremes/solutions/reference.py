import sys


M = 998244353


def expected_prize(k, a):
    n = len(a)
    a = sorted(a)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(x, y):
        return fact[x] * inv[y] % M * inv[x - y] % M if 0 <= y <= x else 0

    total = choose(n, k)
    answer = 0
    for below in range(1, n):
        above = n - below
        few_below = choose(above, k) + below * choose(above, k - 1)
        few_above = choose(below, k) + above * choose(below, k - 1)
        good = total - few_below - few_above  # viz: count
        answer = (answer + (a[below] - a[below - 1]) * good) % M  # viz: add
    return answer * pow(total, M - 2, M) % M


def main():
    data = sys.stdin.read().split()
    print(expected_prize(int(data[1]), [int(x) for x in data[2:]]))


main()
