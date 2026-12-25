import sys


def main():
    words = sys.stdin.read().split()
    m, n = int(words[0]), int(words[1])
    stock = {}
    for i in range(m):
        stock[words[2 + 2 * i]] = int(words[3 + 2 * i])
    at = 2 + 2 * m
    for i in range(n):
        med, qty = words[at + 2 * i], int(words[at + 2 * i + 1])
        ok = stock[med] >= qty
        if ok:
            stock[med] -= qty
        print("yes" if ok else "no")
    print(" ".join(["stock:"] + [str(v) for v in stock.values()]))
    print("open writes: 0")


main()
