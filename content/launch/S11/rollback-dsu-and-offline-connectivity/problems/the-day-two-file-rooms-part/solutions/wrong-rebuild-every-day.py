import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d, k = data[:4]
    doors = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    base = 4 + 2 * m
    pairs = [(data[base + 2 * i], data[base + 2 * i + 1]) for i in range(k)]
    answer = [-1] * k
    for day in range(d + 1):
        near = [[] for _ in range(n + 1)]
        for u, v in doors[day:]:
            near[u].append(v)
            near[v].append(u)
        group = [0] * (n + 1)
        for s in range(1, n + 1):
            if group[s]:
                continue
            group[s] = s
            stack = [s]
            while stack:
                u = stack.pop()
                for v in near[u]:
                    if not group[v]:
                        group[v] = s
                        stack.append(v)
        for i, (x, y) in enumerate(pairs):
            if answer[i] == -1 and group[x] != group[y]:
                answer[i] = day
    print(*answer)


main()
