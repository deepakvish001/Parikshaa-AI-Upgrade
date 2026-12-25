import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, p, q = data[:4]
    a, b = data[4:4 + n], data[4 + n:]
    best = 1 << 60
    for x in range(101):
        kit = sorted(range(n), key=lambda i: x * a[i] + (100 - x) * b[i])[:k]
        best = min(best, (p + sum(a[i] for i in kit)) * (q + sum(b[i] for i in kit)))
    print(best)


main()
