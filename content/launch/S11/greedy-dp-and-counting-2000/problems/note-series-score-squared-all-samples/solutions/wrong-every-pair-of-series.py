import sys


MOD = 1000000007


def total_score(k, s):
    # Return the sum of the squared scores over all samples, modulo 1000000007.
    n = len(s)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(m):
        return fact[m] * inv[k] % MOD * inv[m - k] % MOD if m >= k else 0

    notes = {}
    for value in s:
        notes[value] = notes.get(value, 0) + 1
    many = {}
    for c in notes.values():
        many[c] = many.get(c, 0) + 1
    every = choose(n)
    kinds = sorted(many.items())
    miss = {c: choose(n - c) for c, _ in kinds}
    total = 0
    values = list(notes.values())
    seen = 0
    for f in values:
        for g in values:
            seen += f + g
    for f, a in kinds:
        total += a * (every - miss[f])  # viz: single
        for g, b in kinds:
            pairs = a * b - (a if f == g else 0)
            if pairs:
                both = every - miss[f] - miss[g] + choose(n - f - g) if f + g <= n else 0
                total += pairs * both
        total %= MOD  # viz: pairs
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_score(data[1], data[2:]))


main()
