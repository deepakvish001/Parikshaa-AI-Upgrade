import sys


def main():
    data = sys.stdin.buffer.read().split()
    k, g, q = int(data[0]), int(data[1]), int(data[2])
    n = k * g
    limit = [int(data[3 + i // g]) for i in range(n)]
    at = 3 + k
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
