import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    x = data[2:2 + n]
    for k in range(min(q, 3000)):
        l, r = data[2 + n + 2 * k], data[3 + n + 2 * k]
        piles = {}
        for v in x[l - 1:min(r, l + 49)]:
            p = 2
            while p * p <= v:
                while v % p == 0:
                    piles[p] = piles.get(p, 0) + 1
                    v //= p
                p += 1
            if v > 1:
                piles[v] = piles.get(v, 0) + 1
        nim = 0
        for e in piles.values():
            nim ^= e
        print(sum(1 for e in piles.values() if e ^ nim < e))


main()
