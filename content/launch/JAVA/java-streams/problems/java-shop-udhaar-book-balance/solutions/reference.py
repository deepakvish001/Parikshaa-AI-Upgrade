import sys


def main():
    data = sys.stdin.read().split()
    book = {}
    for i in range(1, len(data), 2):
        book[data[i]] = book.get(data[i], 0) + int(data[i + 1])
    for name in sorted(book):
        if book[name] != 0:
            print(name, book[name])
    print("total", sum(book.values()))


main()
