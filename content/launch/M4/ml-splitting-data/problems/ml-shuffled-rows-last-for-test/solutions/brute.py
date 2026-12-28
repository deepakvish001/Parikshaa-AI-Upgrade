import sys


def split_rows(rows, order, percent):
    n = len(rows)
    size = n * percent // 100
    if 2 * (n * percent - 100 * size) >= 100:
        size += 1
    if size == 0:
        size = 1
    if size == n:
        size = n - 1
    train, test = [], []
    for place in range(n):
        if place + size >= n:
            test.append(rows[order[place]])
        else:
            train.append(rows[order[place]])
    return train, test


def main():
    t = int(sys.stdin.readline())
    for _ in range(t):
        n, d, percent = map(int, sys.stdin.readline().split())
        rows = [list(map(int, sys.stdin.readline().split())) for _ in range(n)]
        order = list(map(int, sys.stdin.readline().split()))
        train, test = split_rows(rows, order, percent)
        print(len(train), len(test))
        for row in train + test:
            print(*row)


main()
