import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    edges = data[2:2 + 2 * (n - 1)]
    out = []
    for w in data[2 + 2 * (n - 1):]:
        linked = [False] * (n + 1)
        linked[1] = True
        for i in range(2, n + 1):
            p, h = edges[2 * (i - 2)], edges[2 * (i - 2) + 1]
            linked[i] = linked[p] and h > w
        out.append(sum(linked))
    print(*out)


main()
