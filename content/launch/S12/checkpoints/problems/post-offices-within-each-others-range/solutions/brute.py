import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = [0] + data[1:n + 1]
    road = [[] for _ in range(n + 1)]
    for i in range(n + 1, len(data), 3):
        u, v, w = data[i], data[i + 1], data[i + 2]
        road[u].append((v, w))
        road[v].append((u, w))
    out = []
    for start in range(1, n + 1):
        found = 0
        todo = [(start, 0, 0)]
        while todo:
            u, back, d = todo.pop()
            if u != start and d <= r[start] and d <= r[u]:
                found += 1
            for v, w in road[u]:
                if v != back:
                    todo.append((v, u, d + w))
        out.append(found)
    print(*out)


main()
