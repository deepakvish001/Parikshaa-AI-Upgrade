import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1:]
    sys.setrecursionlimit(10000)

    def go(i):
        if i == n - 1:
            return p[i]
        best = None
        for j in (i + 2, i + 3):
            if j < n:
                v = go(j)
                if v is not None and (best is None or p[i] + v > best):
                    best = p[i] + v
        return best

    r = go(0)
    print("NO" if r is None else r)


main()
