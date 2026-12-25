import sys


def main():
    data = sys.stdin.read().split()
    n, p = int(data[0]), 1
    books = []
    for i in range(n):
        k = int(data[p])
        p += 1
        for j in range(k):
            books.append((i + j, -i, data[p]))
            p += 1
    books.sort()
    print(" ".join(b[2] for b in books))


main()
