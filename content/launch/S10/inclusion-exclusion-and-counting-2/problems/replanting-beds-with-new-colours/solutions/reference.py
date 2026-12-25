import sys


MOD = 1000000007


def count_replantings(old, pots):
    n = len(old)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD
    beds = [0] * (n + 1)
    have = [0] * (n + 1)
    for colour in old:
        beds[colour] += 1
    for colour in pots:
        have[colour] += 1
    forced = [1]
    for colour in range(1, n + 1):
        a, b = beds[colour], have[colour]
        if not a or not b:
            continue
        rook = [fact[a] * inverse[a - j] % MOD * fact[b] % MOD * inverse[b - j] % MOD * inverse[j] % MOD
                for j in range(min(a, b) + 1)]
        short, long = sorted((rook, forced), key=len)
        product = [0] * (len(short) + len(long) - 1)
        for i, w in enumerate(short):
            product[i:i + len(long)] = [x + w * v for x, v in zip(product[i:i + len(long)], long)]
        forced = [x % MOD for x in product]  # viz: colour
    total = 0
    for j, ways in enumerate(forced):
        total += (-1) ** j * ways * fact[n - j]  # viz: sign
    for b in have:
        total = total * inverse[b] % MOD
    return total % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(count_replantings(data[1:n + 1], data[n + 1:]))


main()
