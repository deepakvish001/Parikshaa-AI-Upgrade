import sys


P = 998244353


def no_long_gap(k, L, M):
    # Return the chance that all k gaps are at most M, modulo P.
    inv = [0, 1] + [0] * k
    for i in range(2, k + 1):
        inv[i] = (P - P // i) * inv[P % i] % P  # viz: table
    share = pow(L, P - 2, P)
    total = 0
    ways = 1
    j = 0
    while j <= k and j * M < L:
        ways = 1
        for i in range(j):
            ways = ways * (k - i) % P * inv[i + 1] % P
        term = ways * pow((L - j * M) * share % P, k - 1, P) % P
        total = (total + term if j % 2 == 0 else total - term) % P  # viz: term
        ways = ways * (k - j) % P * inv[j + 1] % P
        j += 1
    return total


def main():
    k, L, M = map(int, sys.stdin.read().split())
    print(no_long_gap(k, L, M))


main()
