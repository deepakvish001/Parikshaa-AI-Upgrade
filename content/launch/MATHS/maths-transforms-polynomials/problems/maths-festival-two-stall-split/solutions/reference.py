import sys
from operator import add, mul, sub

M = 998244353


def subset_sums(v, k, op):
    size = 1 << k
    for i in range(k):
        h = 1 << i
        if h * h * 2 >= size:
            for s in range(0, size, 2 * h):
                v[s + h:s + 2 * h] = list(map(op, v[s + h:s + 2 * h], v[s:s + h]))
        else:
            for j in range(h):
                v[j + h::2 * h] = list(map(op, v[j + h::2 * h], v[j::2 * h]))


def fair_split(k, d, a, b):
    # a[t], b[u] are the stall counts. Return the 2^k totals modulo 998244353.
    size = 1 << k
    bits = [bin(s).count("1") for s in range(size)]
    f = [[a[s] if bits[s] == r else 0 for s in range(size)] for r in range(k + 1)]
    g = [[b[s] if bits[s] == r else 0 for s in range(size)] for r in range(k + 1)]
    for r in range(k + 1):
        subset_sums(f[r], k, add)
        subset_sums(g[r], k, add)
    total = [[0] * size for _ in range(k + 1)]
    for i in range(k + 1):
        for j in range(k + 1 - i):
            if abs(i - j) <= d:
                total[i + j] = list(map(add, total[i + j], map(mul, f[i], g[j])))  # viz: pair
    result = [0] * size
    for r in range(k + 1):
        subset_sums(total[r], k, sub)
        for s in range(size):
            if bits[s] == r:
                result[s] = total[r][s] % M
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, d = data[0], data[1]
    n = 1 << k
    print(*fair_split(k, d, data[2:2 + n], data[2 + n:]))


main()
