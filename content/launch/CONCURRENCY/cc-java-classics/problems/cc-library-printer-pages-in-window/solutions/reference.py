import sys
from collections import deque


def main():
    lines = sys.stdin.read().split("\n")
    limit, window, q = map(int, lines[0].split())
    book = deque()
    total = 0
    for row in lines[1:q + 1]:
        t, p, k = map(int, row.split())
        while book and book[0][0] <= t - window:
            total -= book.popleft()[1]
        fit = min(k, (limit - total) // p)
        for _ in range(fit):
            book.append((t, p))
        total += fit * p
        print(fit, total)


main()
