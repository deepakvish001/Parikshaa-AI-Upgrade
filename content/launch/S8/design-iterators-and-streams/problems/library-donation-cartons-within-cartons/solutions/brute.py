import sys


def main():
    data = iter(sys.stdin.read().split())
    m, q = int(next(data)), int(next(data))
    rows = [None]
    for _ in range(m):
        t = int(next(data))
        rows.append([int(next(data)) for _ in range(t)])
    books = []
    work = [(-1, ())]
    while work:
        thing, chain = work.pop()
        if thing > 0:
            books.append((thing, chain))
        else:
            inside = chain + (-thing,)
            for child in reversed(rows[-thing]):
                work.append((child, inside))
    for _ in range(q):
        op = next(data)
        if op == "has_next":
            print(1 if books else 0)
        elif op == "next":
            print(books.pop(0)[0] if books else -1)
        elif books:
            carton = books[0][1][-1]
            books = [b for b in books if carton not in b[1]]
            print(1)
        else:
            print(0)


main()
