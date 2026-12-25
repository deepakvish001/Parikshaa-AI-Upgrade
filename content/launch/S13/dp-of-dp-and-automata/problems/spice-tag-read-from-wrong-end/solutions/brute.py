import sys


def digits(x, base, length):
    out = []
    for _ in range(length):
        out.append(x % base)
        x //= base
    return out[::-1]


def main():
    B, L, k, c, t = map(int, sys.stdin.read().split())
    risky = 0
    for x in range(B ** L):
        y = k * x + c
        if y >= B ** L:
            continue
        seen = digits(x, B, L)[::-1]
        check = digits(y, B, L)
        if sum(1 for p, q in zip(seen, check) if p != q) <= t:
            risky += 1
    print(risky % 1000000007)


main()
