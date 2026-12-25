import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    limit = [int(x) for x in data[2:2 + n]]
    at = 2 + n
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]) - 1, int(data[at + 2])
        at += 3
        if kind == 3:
            boards = 1
            for i in range(l + 1, r):
                if limit[i] != limit[i - 1]:
                    boards += 1
            print(boards)
            continue
        value = int(data[at])
        at += 1
        for i in range(l, r):
            if kind == 2:
                limit[i] += value
            elif limit[i] > value:
                limit[i] = value


main()
