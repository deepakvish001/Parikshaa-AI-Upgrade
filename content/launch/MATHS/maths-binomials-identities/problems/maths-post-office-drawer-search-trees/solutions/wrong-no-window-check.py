import sys


M = 1000000007


def count_cabinets(n, path):
    top = 2 * n + 2
    fact = [1] * top
    for i in range(1, top):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * top
    inv[-1] = pow(fact[-1], M - 2, M)
    for i in range(top - 1, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def catalan(m):
        return fact[2 * m] * inv[m] % M * inv[m + 1] % M

    lo, hi = 0, n + 1
    result = 1
    for j, key in enumerate(path):
        if not 0 < key < n + 1:
            return 0
        lo, hi = min(lo, key - 1), max(hi, key + 1)
        if j + 1 == len(path):
            result = result * catalan(key - lo - 1) % M * catalan(hi - key - 1) % M  # viz: last
        elif path[j + 1] < key:
            result = result * catalan(hi - key - 1) % M  # viz: left
            hi = key
        else:
            result = result * catalan(key - lo - 1) % M  # viz: right
            lo = key
    return result


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(count_cabinets(data[0], data[2:]))


main()
