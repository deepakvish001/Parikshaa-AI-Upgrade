import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, fee = d[0], d[1]
    crates = d[2:2 + n]
    staff = d[2 + n:2 + 2 * n]
    par = d[2 + 2 * n:1 + 3 * n]
    road = d[1 + 3 * n:4 * n]
    best_p, best_q = 0, 1
    for mask in range(1, 1 << n):
        p, q, tops = 0, fee, 0
        for i in range(n):
            if mask >> i & 1:
                p += crates[i]
                q += staff[i]
                if i > 0 and mask >> (par[i - 1] - 1) & 1:
                    q += road[i - 1]
                else:
                    tops += 1
        if tops == 1 and p * best_q > best_p * q:
            best_p, best_q = p, q
    a, b = best_p, best_q
    while b:
        a, b = b, a % b
    print(best_p // a, best_q // a)


main()
