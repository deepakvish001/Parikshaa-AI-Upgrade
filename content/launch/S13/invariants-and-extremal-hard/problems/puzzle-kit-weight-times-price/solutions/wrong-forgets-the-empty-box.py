import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, p, q = data[:4]
    a, b = data[4:4 + n], data[4 + n:]

    def lowest(x, y):
        kit = sorted(range(n), key=lambda i: x * a[i] + y * b[i])[:k]
        return sum(a[i] for i in kit), sum(b[i] for i in kit)

    s, t = lowest(3 * 10**7, 1), lowest(1, 3 * 10**7)
    kits, todo = [s, t], [(s, t)]
    while todo:
        s, t = todo.pop()
        x, y = s[1] - t[1], t[0] - s[0]
        c = lowest(x, y)
        kits.append(c)
        if x * c[0] + y * c[1] < x * s[0] + y * s[1]:
            todo += [(s, c), (c, t)]
    w, c = min(kits, key=lambda kit: kit[0] * kit[1])
    print((p + w) * (q + c))


main()
