import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    up = [0, 0] + data[2:n + 1]
    opened = [False] * (n + 1)

    def hub(x):
        while x and not opened[x]:
            x = up[x]
        return x

    def inside(x, v):
        while x and x != v:
            x = up[x]
        return x == v

    at = n + 1
    for _ in range(q):
        t, v = data[at], data[at + 1]
        at += 2
        if t == 1:
            opened[v] = not opened[v]
        else:
            mine = hub(v)
            print(sum(1 for x in range(1, n + 1) if inside(x, v) and hub(x) == mine))


main()
