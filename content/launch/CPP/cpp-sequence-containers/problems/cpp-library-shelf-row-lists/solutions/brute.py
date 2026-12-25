import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    books = []
    for _ in range(q):
        kind, r = next(data), next(data)
        if kind == 1:
            books.append((r, next(data)))
        elif kind == 2:
            for i in range(len(books) - 1, -1, -1):
                if books[i][0] == r:
                    del books[i]
                    break
        elif kind == 3:
            c = next(data)
            row = [x for s, x in books if s == r]
            print(row[c - 1] if c <= len(row) else -1)
        else:
            b = next(data)
            if r != b:
                moved = [(b, x) for s, x in books if s == r]
                books = [p for p in books if p[0] != r] + moved
    for s in range(1, n + 1):
        row = [x for t, x in books if t == s]
        print(*([len(row)] + row))


main()
