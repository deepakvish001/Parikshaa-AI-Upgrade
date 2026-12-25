import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    m, q = d[0], d[1]
    M = 1000000007
    a, b = 1, 0
    for i in range(m - 1, -1, -1):
        c, e = d[2 + 2 * i], d[3 + 2 * i]
        b = (b + a * e) % M
        a = a * c % M
    print(" ".join(str((a * s + b) % M) for s in d[2 + 2 * m:]))


main()
