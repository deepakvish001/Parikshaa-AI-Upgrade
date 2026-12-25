import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    g = [next(data) for _ in range(n)]
    y = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r, year = next(data), next(data), next(data)
        best = None
        run = None
        for i in range(l - 1, r):
            if y[i] > year:
                run = None
                continue
            run = g[i] if run is None or run < 0 else run + g[i]
            if best is None or run > best:
                best = run
        print("NONE" if best is None else best)


main()
