import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    limit, q = data[0], data[1]
    book = []
    for i in range(q):
        r, w = data[2 + 2 * i], data[3 + 2 * i]
        legal = sum(1 for s in book if s[1] == 0)
        ok = r in range(7) and w in (0, 1) and legal < limit
        if ok:
            book.append((r, w))
        total = sum(a + b for a, b in book)
        legal = sum(1 for s in book if s[1] == 0)
        last = book[-1] if book else (0, 0)
        print(int(ok), total, legal, last[0], last[1])


main()
