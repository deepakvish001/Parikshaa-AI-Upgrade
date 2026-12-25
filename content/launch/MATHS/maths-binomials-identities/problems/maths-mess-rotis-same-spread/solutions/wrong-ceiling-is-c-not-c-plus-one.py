import sys


M = 1000000007


def roti_plans(n, s, c, l):
    # l is the list of n minimum amounts. Return the number of ways modulo 1000000007.
    left = s - sum(l)
    if left < 0 or left > n * c:
        return 0
    size = n + left + 1
    fact = [1] * size
    for i in range(1, size):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * size
    inv[size - 1] = pow(fact[size - 1], M - 2, M)
    for i in range(size - 1, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(a, b):
        return fact[a] * inv[b] % M * inv[a - b] % M

    total = 0
    for j in range(min(n, left // (c or 1)) + 1):
        rest = left - j * (c or 1)
        term = choose(n, j) * choose(rest + n - 1, n - 1)
        total = (total + (-term if j % 2 else term)) % M  # viz: term
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, c = data[:3]
    print(roti_plans(n, s, c, data[3:3 + n]))


main()
