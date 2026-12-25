import sys


MOD = 1000000007


def count_rows(n, w, t, k):
    full = (1 << (w - 1)) - 1
    cnt = [0] * (full + 1)
    cnt[0] = 1
    for tree in range(1, n + 1):
        need = t if tree >= w else 0
        after = [0] * (full + 1)
        for mask in range(full + 1):
            ways = cnt[mask]
            if ways == 0:
                continue
            seen = bin(mask).count("1")
            if seen + 1 >= need:
                after[(mask << 1 | 1) & full] += ways * (k - seen)
            if seen >= need:
                rest = mask
                while rest:
                    bit = rest & -rest
                    rest ^= bit
                    after[((mask ^ bit) << 1 | 1) & full] += ways
        cnt = [x % MOD for x in after]  # viz: tree
    return sum(cnt) % MOD


def main():
    n, w, t, k = map(int, sys.stdin.read().split())
    print(count_rows(n, w, t, k))


main()
