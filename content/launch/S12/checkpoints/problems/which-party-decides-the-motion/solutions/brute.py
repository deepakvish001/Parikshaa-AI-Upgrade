import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, need_seats = data[0], data[1]
    parties = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    mod = 998244353
    share = pow(100, mod - 2, mod)
    out = []
    for i in range(n):
        states = [(0, 1)]
        for j, (w, c) in enumerate(parties):
            if j != i:
                states = [(s + w, q * c * share % mod) for s, q in states] + [(s, q * (100 - c) * share % mod) for s, q in states]
        mine = parties[i][0]
        out.append(sum(q for s, q in states if s < need_seats <= s + mine) % mod)
    print(*out)


main()
