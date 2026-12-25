import sys


def most_data(k, g):
    none = -10 ** 18
    a = [0] * (k + 1)
    b = [none] * (k + 1)
    c = [none] * (k + 1)
    if k >= 1:
        b = [none] + [0] * k
    if k >= 2:
        c = [none, none] + [0] * (k - 1)
    first = True
    for x, y, z in g:
        if first:
            na = [x] * (k + 1)
            nb = [none] + [y] * k
            nc = ([none, none] + [z] * k)[:k + 1]
            first = False
        else:
            a1 = [none] + a[:-1]
            b1 = [none] + b[:-1]
            c1 = [none] + c[:-1]
            a2 = ([none, none] + a)[:k + 1]
            c2 = ([none, none] + c)[:k + 1]
            na = [x + max(p, q, r) for p, q, r in zip(a, b1, c2)]
            nb = [y + max(p, q, r) for p, q, r in zip(b, a1, c1)]
            nc = [z + max(p, q, r) for p, q, r in zip(c, b1, a2)]
        a, b, c = na, nb, nc  # viz: hour
    return max(a[k], b[k], c[k])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(most_data(k, [data[2 + 3 * i:5 + 3 * i] for i in range(n)]))


main()
