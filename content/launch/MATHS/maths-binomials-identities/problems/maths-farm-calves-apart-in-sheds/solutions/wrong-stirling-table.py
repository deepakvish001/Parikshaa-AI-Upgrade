import sys


M = 1000000007


def count_sheds(n, k, d):
    if k > n:
        return 0
    if n < d:
        return 1 if k == n else 0
    size, groups = n - d + 1, k - d + 1
    if groups <= 0:
        return 0
    row = [1] + [0] * groups
    for _ in range(size):
        for j in range(groups, 0, -1):
            row[j] = (j * row[j] + row[j - 1]) % M
        row[0] = 0
    return row[groups]
    fact = [1] * (groups + 1)
    for i in range(1, groups + 1):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * (groups + 1)
    inv[groups] = pow(fact[groups], M - 2, M)
    for i in range(groups, 0, -1):
        inv[i - 1] = inv[i] * i % M
    total = 0
    for i in range(groups + 1):
        term = inv[i] * inv[groups - i] % M * pow(groups - i, size, M)  # viz: term
        total = (total - term if i % 2 else total + term) % M  # viz: add
    return total


def main():
    n, k, d = map(int, sys.stdin.read().split())
    print(count_sheds(n, k, d))


main()
