import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, p, q, a, b, t = data[:6]
    out = []
    for n in data[6:]:
        older, last = a, b
        for _ in range(n - 1):
            older, last = last, (p * last + q * older) % m
        out.append(older)
    print(*out)


main()
