import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, p = data[:3]
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    last = [0] * (n + 1)

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(m):
        a, b = root(data[3 + 2 * i]), root(data[4 + 2 * i])
        if a != b:
            parent[b] = a
            size[a] += size[b]
            last[a] = i + 1
    for i in range(p):
        a, b = data[3 + 2 * m + 2 * i], data[4 + 2 * m + 2 * i]
        if a == b:
            print(0, 1)
        elif root(a) != root(b):
            print(-1, 0)
        else:
            print(last[root(a)], size[root(a)])


main()
