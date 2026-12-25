import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    graphs = [[[] for _ in range(n + 1)] for _ in range(2)]
    for day in range(q):
        t, u, v = data[2 + 3 * day: 5 + 3 * day]
        graphs[t - 1][u].append(v)
        graphs[t - 1][v].append(u)
        labels = []
        for graph in graphs:
            mark = [0] * (n + 1)
            for s in range(1, n + 1):
                if not mark[s]:
                    mark[s] = s
                    stack = [s]
                    while stack:
                        x = stack.pop()
                        for y in graph[x]:
                            if not mark[y]:
                                mark[y] = s
                                stack.append(y)
            labels.append(mark)
        seen = {}
        total = 0
        for x in range(1, n + 1):
            key = (labels[0][x], labels[1][x])
            total += seen.get(key, 0)
            seen[key] = seen.get(key, 0) + 1
        print(total)


main()
