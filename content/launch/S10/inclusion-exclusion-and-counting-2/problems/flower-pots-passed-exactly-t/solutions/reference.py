import sys


MOD = 1000000007


def count_routes(n, m, t, pots):
    top = max(n + m, len(pots))
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % MOD
    inverse = [1] * (top + 1)
    inverse[top] = pow(fact[top], MOD - 2, MOD)
    for i in range(top, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD

    def choose(a, b):
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD

    spots = sorted(pots)
    k = len(spots)
    link = [[] for _ in range(k)]
    for i, (x, y) in enumerate(spots):
        for j in range(i):
            px, py = spots[j]
            if py <= y:
                link[i].append((j, choose(x - px + y - py, x - px)))
    after = [choose(n - x + m - y, n - x) for x, y in spots]
    chain = [choose(x + y, x) for x, y in spots]
    sums = [choose(n + m, n)]
    for size in range(1, k + 1):
        sums.append(sum(c * a for c, a in zip(chain, after)) % MOD)  # viz: level
        chain = [sum(chain[j] * w for j, w in link[i]) % MOD for i in range(k)]
    total = 0
    for j in range(t, k + 1):
        term = choose(j, t) * sums[j] % MOD
        total = (total + (term if (j - t) % 2 == 0 else MOD - term)) % MOD  # viz: undo
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, t = data[:4]
    pots = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(k)]
    print(count_routes(n, m, t, pots))


main()
