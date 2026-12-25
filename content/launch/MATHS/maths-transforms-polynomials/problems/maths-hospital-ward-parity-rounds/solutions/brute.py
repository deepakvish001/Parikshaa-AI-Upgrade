import sys


def main():
    P = 998244353
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    g = [0] + data[2:2 + n]
    e = [0] + data[2 + n:]
    f = [data[1]]
    for i in range(1, n + 1):
        r = 0
        for k in range(1, i + 1):
            r = (r + g[k] * f[i - k]) % P
        f.append((r + e[i]) % P if r % 2 == 0 else r * e[i] % P)
    print(*f)


main()
