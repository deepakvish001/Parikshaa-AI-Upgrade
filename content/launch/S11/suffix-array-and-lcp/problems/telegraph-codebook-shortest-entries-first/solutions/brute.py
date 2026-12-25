import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    ks = [int(x) for x in data[2:]]
    book = []
    for length in range(1, len(s) + 1):
        first = {}
        for i in range(len(s) - length + 1):
            first.setdefault(s[i:i + length], i)
        for block in sorted(first):
            book.append((first[block] + 1, length))
        if len(book) >= max(ks):
            break
    for k in ks:
        if k <= len(book):
            print(*book[k - 1])
        else:
            print(-1)


main()
