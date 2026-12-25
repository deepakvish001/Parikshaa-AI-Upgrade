import sys


def main():
    P = 998244353
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, L = data[:3]
    water = data[3:3 + n]
    g = data[3 + n:]
    starts = [(s, 0) for s in range(L)] + [(s, m - 1) for s in range(n - m, L - 1, -1)]
    for s, lead in starts:
        x = water[s + lead] * pow(g[lead], P - 2, P) % P
        for j in range(m):
            water[s + j] = (water[s + j] - x * g[j]) % P
    print(*water[L:L + m - 1])


main()
