import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, p, q = data[:4]
    a, b = data[4:4 + n], data[4 + n:]
    kit = sorted(range(n), key=lambda i: a[i] * b[i])[:k]
    print((p + sum(a[i] for i in kit)) * (q + sum(b[i] for i in kit)))


main()
