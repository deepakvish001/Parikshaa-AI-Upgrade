import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [(data[5 + 3 * i], i, data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
    group = list(range(n + 1))
    near = [[] for _ in range(n + 1)]
    for c, i, u, v in sorted(roads):
        a, b = group[u], group[v]
        if a != b:
            group = [a if g == b else g for g in group]
            near[u].append((v, c))
            near[v].append((u, c))
    for i in range(q):
        a, b = data[3 + 3 * m + 2 * i], data[4 + 3 * m + 2 * i]
        stack = [(a, 0, 0, 0)]
        while stack:
            at, parent, top, count = stack.pop()
            if at == b:
                print(top, count)
                break
            for other, c in near[at]:
                if other != parent:
                    if c > top:
                        stack.append((other, at, c, 1))
                    else:
                        stack.append((other, at, top, count + (c == top)))


main()
