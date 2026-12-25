import sys


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    m, n, q = next(data), next(data), next(data)
    gears = [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            i, e = next(data), next(data)
            gears[i - 1] = e
        else:
            l, r, x = next(data), next(data), next(data)
            for e in gears[l - 1:r]:
                x = pow(x, e, m)
            print(x)


main()
