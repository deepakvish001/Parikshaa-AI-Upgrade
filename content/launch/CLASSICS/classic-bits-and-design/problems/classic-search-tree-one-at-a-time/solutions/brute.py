import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    books = sorted(int(data[2 + 3 * i]) for i in range(n))
    at = 0
    for op in data[2 + 3 * n:2 + 3 * n + q]:
        if op == "h":
            print(1 if at < n else 0)
        elif at < n:
            print(books[at])
            at += 1
        else:
            print(-1)


main()
