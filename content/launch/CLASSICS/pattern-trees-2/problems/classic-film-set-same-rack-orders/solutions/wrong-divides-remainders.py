import sys


def other_orders(n, order):
    # order lists the scene numbers as filmed. Return the count of other orders, mod 1000000007.
    mod = 1000000007
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    at = [0] * (n + 2)
    for i in range(n):
        at[order[i]] = i + 1
    before = list(range(-1, n + 1))
    after = list(range(1, n + 3))
    ways = [1] * (n + 2)
    below = [0] * (n + 2)
    for i in range(n - 1, 0, -1):
        k = order[i]
        a, b = before[k], after[k]
        p = a if at[a] > at[b] else b
        after[a] = b
        before[b] = a
        s, t = below[p], below[k] + 1
        ways[p] = ways[p] * ways[k] % mod * (fact[s + t] * inv[s] % mod * inv[t] % mod) % mod  # viz: join
        below[p] = s + t
    product = 1
    for key in order:
        product = product * (below[key] + 1) % mod
    return (fact[n] // product - 1) % mod


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    order = [int(x) for x in data[1:]]
    print(other_orders(n, order))


main()
