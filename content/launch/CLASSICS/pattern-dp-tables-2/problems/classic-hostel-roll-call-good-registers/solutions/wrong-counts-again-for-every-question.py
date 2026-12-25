import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    mod = 998244353
    out = []
    for n in data[1:]:
        a, b, c, d, e, f = 1, 0, 0, 0, 0, 0
        for _ in range(n):
            clean = a + b + c
            missed = d + e + f
            a, b, c, d, e, f = clean % mod, a, b, (clean + missed) % mod, d, e
        out.append((a + b + c + d + e + f) % mod)
    print(*out)


main()
