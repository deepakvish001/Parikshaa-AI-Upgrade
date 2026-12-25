import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    books = [data[2:2 + n]]
    for j in range(q):
        f, x, v = data[2 + n + 3 * j:5 + n + 3 * j]
        book = list(books[f])
        book[x - 1] = v
        books.append(book)
    print(*sorted(range(q + 1), key=lambda j: (books[j], j)))


main()
