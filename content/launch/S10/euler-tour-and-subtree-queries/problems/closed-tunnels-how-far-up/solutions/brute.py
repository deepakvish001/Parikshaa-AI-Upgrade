import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    closed = [False] * (n + 1)
    for i in range(q):
        kind, v = int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])
        if kind == 1:
            closed[v] = not closed[v]
        else:
            while v != 1 and not closed[v]:
                v = parent[v]
            print(v)


main()
