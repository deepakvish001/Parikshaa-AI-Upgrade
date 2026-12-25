import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    first = {}
    for i in range(n):
        first.setdefault(d[2 + i], i)
    stock = d[2 + n:2 + 2 * n]
    for book in d[2 + 2 * n:2 + 2 * n + q]:
        if book not in first:
            print("unknown")
            continue
        k = first[book]
        if stock[k]:
            stock[k] -= 1
            print("lent", k + 1, stock[k])
        else:
            print("none", k + 1)


main()
