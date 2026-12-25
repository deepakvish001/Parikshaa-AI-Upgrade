import sys


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    w = [int(next(it)) for _ in range(n)]
    a, b = 0, n
    for _ in range(q):
        if next(it) == "R":
            a, b = 0, n
        else:
            f, c = int(next(it)), int(next(it))
            lo = min(max(a + f, a), b)
            hi = min(max(a + f + c, lo), b)
            a, b = lo, hi
        print(a, b - a, max(w[a:b], default=0))


main()
