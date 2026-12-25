import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    edges = [[] for _ in range(n)]
    free = n
    for rule in range(q):
        a, b, ln, d = data[2 + 4 * rule: 6 + 4 * rule]
        for i in range(ln):
            x, y = a - 1 + i, b - 1 + i
            edges[x].append((y, d))
            edges[y].append((x, -d))
        value = [None] * n
        groups = 0
        for start in range(n):
            if value[start] is not None:
                continue
            groups += 1
            value[start] = 0
            stack = [start]
            while stack:
                x = stack.pop()
                for y, w in edges[x]:
                    if value[y] is None:
                        value[y] = value[x] + w
                        stack.append(y)
                    elif value[y] != value[x] + w:
                        print(rule + 1, free)
                        return
        free = groups
    print(0, free)


main()
