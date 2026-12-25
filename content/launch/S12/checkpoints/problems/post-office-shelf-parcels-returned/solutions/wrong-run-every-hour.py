import sys


def main():
    d = iter(sys.stdin.read().split())
    n, c, q = int(next(d)), int(next(d)), int(next(d))
    a = [int(next(d)) for _ in range(n)]
    for _ in range(q):
        kind = next(d)
        if kind == "1":
            i = int(next(d))
            a[i - 1] = int(next(d))
            continue
        l, r, x = int(next(d)), int(next(d)), int(next(d))
        back = 0
        for v in a[l - 1:r]:
            x += v
            if x > c:
                back += x - c
                x = c
            if x < 0:
                x = 0
        print(x, back)


main()
