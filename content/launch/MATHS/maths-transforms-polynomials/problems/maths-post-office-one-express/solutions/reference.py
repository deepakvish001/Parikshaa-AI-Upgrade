import sys


M = 998244353
ROOT = [None] * 18
BACK = [None] * 18
for bit in range(17):
    h = 1 << bit
    for table, w in ((ROOT, pow(3, (M - 1) // (2 * h), M)), (BACK, pow(3, M - 1 - (M - 1) // (2 * h), M))):
        row = [1] * h
        for i in range(1, h):
            row[i] = row[i - 1] * w % M
        table[bit] = row


def ntt(a):
    n = len(a)
    for bit in range(n.bit_length() - 2, -1, -1):
        h = 1 << bit
        row = ROOT[bit]
        if 2 * h * h >= n:
            for s in range(0, n, 2 * h):
                u, v = a[s:s + h], a[s + h:s + 2 * h]
                a[s:s + h] = [(x + y) % M for x, y in zip(u, v)]
                a[s + h:s + 2 * h] = [(x - y) * w % M for x, y, w in zip(u, v, row)]
        else:
            for j in range(h):
                w = row[j]
                u, v = a[j::2 * h], a[j + h::2 * h]
                a[j::2 * h] = [(x + y) % M for x, y in zip(u, v)]
                a[j + h::2 * h] = [(x - y) * w % M for x, y in zip(u, v)]


def intt(a):
    n = len(a)
    for bit in range(n.bit_length() - 1):
        h = 1 << bit
        row = BACK[bit]
        if 2 * h * h >= n:
            for s in range(0, n, 2 * h):
                u = a[s:s + h]
                v = [y * w % M for y, w in zip(a[s + h:s + 2 * h], row)]
                a[s:s + h] = [(x + y) % M for x, y in zip(u, v)]
                a[s + h:s + 2 * h] = [(x - y) % M for x, y in zip(u, v)]
        else:
            for j in range(h):
                w = row[j]
                u = a[j::2 * h]
                v = [y * w % M for y in a[j + h::2 * h]]
                a[j::2 * h] = [(x + y) % M for x, y in zip(u, v)]
                a[j + h::2 * h] = [(x - y) % M for x, y in zip(u, v)]
    shrink = pow(n, M - 2, M)
    a[:] = [x * shrink % M for x in a]


def multiply(a, b):
    need = len(a) + len(b) - 1
    size = 1
    while size < need:
        size *= 2
    fa = a + [0] * (size - len(a))
    fb = b + [0] * (size - len(b))
    ntt(fa)
    ntt(fb)
    fa = [x * y % M for x, y in zip(fa, fb)]
    intt(fa)
    return fa[:need]


def cyclic(a, hb):
    fa = a + [0] * (len(hb) - len(a))
    ntt(fa)
    fa = [x * y % M for x, y in zip(fa, hb)]
    intt(fa)
    return fa

def series_exp(f, n):
    size = 1
    while size < n:
        size *= 2
    f = f + [0] * (size - len(f))
    inv = [0, 1] + [0] * size
    for i in range(2, size + 1):
        inv[i] = (M - M // i) * inv[M % i] % M
    g, h = [1], [1]
    m = 1
    while m < n:
        hg = g + [0] * m
        ntt(hg)
        s = cyclic([i * f[i] % M for i in range(1, m)], hg)
        hh = h + [0] * m
        ntt(hh)
        t = cyclic([-x % M for x in s[m - 1:2 * m - 1]], hh)
        e = [(f[m + k] - t[k] * inv[m + k]) % M for k in range(m)]
        g += cyclic(e, hg)[:m]
        if 2 * m < n:
            p = cyclic(g, hh)
            q = cyclic([0] * m + p[m:], hh)
            h += [-x % M for x in q[m:]]
        m *= 2
    return g[:n]

def express_post(n, c, e):
    # c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Return the counts for 1..n.
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    ifact = [1] * (n + 1)
    ifact[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        ifact[i - 1] = ifact[i] * i % M
    plain = [0] * (n + 1)
    fast = [0] * (n + 1)
    for k in range(1, n + 1):
        plain[k] = c[k] * ifact[k] % M
        fast[k] = e[k] * ifact[k] % M  # viz: scale
    packed = series_exp(plain, n + 1)
    both = multiply(fast, packed)
    result = [0] * n
    for m in range(1, n + 1):
        result[m - 1] = both[m] * fact[m] % M  # viz: back
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*express_post(n, [0] + data[1:n + 1], [0] + data[n + 1:]))


main()
