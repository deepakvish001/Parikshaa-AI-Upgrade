import sys


def expected_packets(n, d, h, r):
    # n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
    if h + r // d >= n:
        return 0
    m = 998244353
    inv = pow(n, -1, m)
    nxt = []
    for i in range(n - 1, h - 1, -1):
        size = d * (n - i)
        cur = [0] * (size + 1)
        spare = i * inv % m
        fresh = (n - i) * inv % m
        for j in range(size - 1, -1, -1):
            after = nxt[j] if j < len(nxt) else 0
            if j + 1 >= d and len(nxt) > j + 1 - d:
                again = nxt[j + 1 - d]
            elif j + 1 >= d:
                again = 0
            else:
                again = cur[j + 1]
            cur[j] = (1 + spare * again + fresh * after) % m
        nxt = cur  # viz: row
    return nxt[r]


def main():
    n, d, h, r = map(int, sys.stdin.read().split())
    print(expected_packets(n, d, h, r))


main()
