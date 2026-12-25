import sys


def prime_teams(k, a):
    # Return the number of neat teams modulo 1000000007.
    mod = 1000000007
    top = max(a)
    seen = [0] * (top + 1)
    for x in a:
        seen[x] += 1
    n = len(a)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    composite = [False] * (top + 1)
    for p in range(2, top + 1):
        if not composite[p]:
            for m in range(2 * p, top + 1, p):
                composite[m] = True
    exact = [0] * (top + 1)
    total = 0
    for d in range(top, 1, -1):
        have = sum(seen[d::d])
        if have < k:
            continue
        ways = fact[have] * inv[k] % mod * inv[have - k] % mod
        exact[d] = ways
        for m in range(2 * d, top + 1, d):
            c = sum(seen[m::m])
            if c >= k:
                exact[d] -= fact[c] * inv[k] % mod * inv[c - k] % mod
        exact[d] %= mod
        if not composite[d]:
            total += exact[d]
    return total % mod


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    print(prime_teams(k, a))


main()
