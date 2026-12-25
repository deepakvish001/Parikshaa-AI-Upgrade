import sys


MOD = 998244353


def season_scores(k, points, queries):
    # Return one score modulo 998244353 for every pair (l, r).
    top = k + 3
    fact = [1] * top
    for i in range(1, top):
        fact[i] = fact[i - 1] * i % MOD
    inv = [pow(v, MOD - 2, MOD) for v in fact]

    def weights(count, t):
        # Lagrange weights of the nodes 0 .. count-1 at the point t
        after = [1] * (count + 1)
        for i in range(count - 1, -1, -1):
            after[i] = after[i + 1] * (t - i) % MOD
        before, out = 1, [0] * count
        for i in range(count):
            w = before * after[i + 1] % MOD * inv[i] % MOD * inv[count - 1 - i] % MOD
            out[i] = -w % MOD if (count - 1 - i) & 1 else w
            before = before * (t - i) % MOD
        return out

    def dot(a, b):
        return sum(x * y for x, y in zip(a, b)) % MOD

    first = dot(weights(k + 1, MOD - 1), points)
    last = dot(weights(k + 1, k + 1), points)
    f = [first] + list(points) + [last]
    p, q = [0], [0]
    for x in range(1, top):
        p.append((p[-1] + f[x]) % MOD)
        q.append((q[-1] + x * f[x]) % MOD)
    res = []
    for l, r in queries:
        high = weights(top, r % MOD)
        low = weights(top, (l - 1) % MOD)
        gain = dot(high, p) - dot(low, p)
        moved = dot(weights(top - 1, r % MOD), q[:-1]) - dot(weights(top - 1, (l - 1) % MOD), q[:-1])
        res.append(((r + 1) * gain - moved) % MOD)  # viz: query
    return res


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    points = data[2:k + 3]
    queries = [(data[k + 3 + 2 * i], data[k + 4 + 2 * i]) for i in range(q)]
    for v in season_scores(k, points, queries):
        print(v)


main()
