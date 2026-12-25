import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q, top = next(d), next(d), next(d)
    a = [next(d) for _ in range(n)]
    for _ in range(q):
        if next(d) == 1:
            i, v = next(d), next(d)
            a[i - 1] = v
        else:
            l, r, x = next(d), next(d), next(d)
            for v in a[l - 1:r]:
                x = min(top, max(0, x + v))
            print(x)


main()
