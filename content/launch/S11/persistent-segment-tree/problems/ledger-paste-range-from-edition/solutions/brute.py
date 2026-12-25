import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    made = [None]

    def value(e, page):
        while e:
            kind, v, x, y, z = made[e]
            if kind == 1:
                if x == page:
                    return y
                e = v
            else:
                e = x if y <= page <= z else v
        return a[page - 1]

    for _ in range(q):
        kind, v = next(data), next(data)
        if kind == 1:
            made.append((1, v, next(data), next(data), 0))
        elif kind == 2:
            made.append((2, v, next(data), next(data), next(data)))
        else:
            l, r = next(data), next(data)
            print(sum(value(v, page) for page in range(l, r + 1)))


main()
