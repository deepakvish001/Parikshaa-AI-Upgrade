import sys


def first_totals(queries):
    # Each query is (b, c, K). Return the list of sums modulo 1000000007.
    mod = 1000000007
    res = []
    for b, c, k in queries:
        m = c + 1
        k %= mod
        count = k + 1
        p = 1
        worth = 1
        total = 0
        while p <= k:
            full = count // (p * m)
            rem = count % (p * m)
            q = rem // p
            digits = full * p * (m * (m - 1) // 2) + p * (q * (q - 1) // 2) + (rem % p) * q
            total = (total + digits % mod * worth) % mod  # viz: place
            worth = worth * b % mod
            p *= m
        res.append(total)
    return res


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
    print("\n".join(map(str, first_totals(queries))))


main()
