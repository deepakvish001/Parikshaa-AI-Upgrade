import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, d = data[0], data[1]
    n = 1 << k
    a = data[2:2 + n]
    b = data[2 + n:]
    out = []
    for s in range(n):
        total = 0
        for t in range(s + 1):
            if t & s == t:
                u = s - t
                if abs(bin(t).count("1") - bin(u).count("1")) <= d:
                    total += a[t] * b[u]
        out.append(total % 998244353)
    print(*out)


main()
