import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    check = data[2]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        graph[int(data[3 + 2 * i])].append(int(data[4 + 2 * i]))
    total = 0
    todo = [(1, check[0] == "1")]
    while todo:
        u, seen = todo.pop()
        if u == n:
            total += seen
        for v in graph[u]:
            todo.append((v, seen or check[v - 1] == "1"))
    print(total % 1000000007)


main()
