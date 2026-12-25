import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    par = [0, 0] + data[2:n + 1]
    serial = [0] + data[n + 1:2 * n + 1]
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[par[v]].append(v)
    at = 2 * n + 1
    answer = []
    for i in range(q):
        k, u, v = data[at + 3 * i:at + 3 * i + 3]
        if k == 1:
            serial[u], serial[v] = serial[v], serial[u]
            continue
        found, todo = [], [u]
        while todo:
            x = todo.pop()
            found.append(serial[x])
            todo.extend(kids[x])
        found.sort()
        answer.append(1 + sum(1 for a, b in zip(found, found[1:]) if b != a + 1))
    print(*answer)


main()
