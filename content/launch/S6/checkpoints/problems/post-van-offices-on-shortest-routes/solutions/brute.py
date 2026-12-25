import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    graph = [set() for _ in range(n + 1)]
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        graph[a].add(b)
        graph[b].add(a)
    paths = [[1]]
    for length in range(n):
        done = [set(p) for p in paths if p[-1] == n]
        if done:
            print(length, len(set.union(*done)), len(set.intersection(*done)))
            return
        paths = [p + [v] for p in paths for v in graph[p[-1]] if v not in p]
    print(-1, 0, 0)


main()
