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

def series_inverse(f, n):
    g = [pow(f[0], M - 2, M)]
    m = 1
    while m < n:
        size = 2 * m
        hg = g + [0] * (size - m)
        ntt(hg)
        head = f[:size]
        p = cyclic(head, hg)
        e = cyclic([0] * m + p[m:], hg)
        g += [-x % M for x in e[m:]]
        m = size
    return g[:n]

def two_gangs(n, g):
    # g[m] is the number of all arrangements of m students; g[0] is 1. Return the answers for 1..n.
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    ifact = [1] * (n + 1)
    ifact[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        ifact[i - 1] = ifact[i] * i % M
    egf = [1] + [0] * n
    for m in range(1, n + 1):
        egf[m] = g[m] * ifact[m] % M  # viz: scale
    slope = [m * egf[m] % M for m in range(1, n + 1)]
    ratio = multiply(slope, series_inverse(egf, n))
    single = [0] + [ratio[m - 1] * ifact[m] % M * fact[m - 1] % M for m in range(1, n + 1)]
    square = multiply(single, single)
    half = (M + 1) // 2
    result = [0] * n
    for m in range(1, n + 1):
        result[m - 1] = square[m] * half % M * fact[m] % M  # viz: back
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*two_gangs(n, [1] + data[1:]))


main()
