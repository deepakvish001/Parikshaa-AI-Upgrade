import sys


MOD = 1000000007


def count_swaps(n, L):
    inverse = [1] * (n + 1)
    for i in range(2, n + 1):
        inverse[i] = MOD - (MOD // i) * inverse[MOD % i] % MOD
    share = [0] * (n + 1)
    share[0] = 1
    running = 0
    factorial = 1
    for m in range(1, n + 1):
        running = 0
        for j in range(m - L + 1):
            running = (running + share[j]) % MOD
        share[m] = running * inverse[m] % MOD  # viz: size
        factorial = factorial * m % MOD
    return share[n] * factorial % MOD


def main():
    n, L = map(int, sys.stdin.read().split())
    print(count_swaps(n, L))


main()
