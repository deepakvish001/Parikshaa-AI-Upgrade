import sys


def main():
    data = sys.stdin.read().split()
    n, T = int(data[0]), int(data[1])
    books = [(int(data[2 + 2 * i]), int(data[3 + 2 * i]), i) for i in range(n)]
    books.sort()
    best, who = -1, 0
    for skip in range(n):
        free, busy_until = 0, 0
        for s, e, i in books:
            if i == skip:
                continue
            free = max(free, s - busy_until)
            busy_until = max(busy_until, e)
        free = max(free, T - busy_until)
        if free > best:
            best, who = free, skip + 1
    print(best, who)


main()
