import sys
from operator import mul

MOD = 998244353


def count_lineups(n, sizes):
    allowed = [0] * (n + 1)
    for s in range(min(sizes), max(sizes) + 1):
        allowed[s] = 1
    weight = [0] * (n + 1)
    for size in range(1, n + 1):
        weight[size] = (allowed[size] - sum(map(mul, allowed[1:size], weight[size - 1:0:-1]))) % MOD
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD
    share = [weight[s] * inverse[s] % MOD for s in range(n + 1)]
    ways = [1]
    for length in range(1, n + 1):
        ways.append(sum(map(mul, share[1:length + 1], ways[::-1])) % MOD)  # viz: line
    return ways[n] * fact[n] % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_lineups(data[0], data[2:]))


main()
