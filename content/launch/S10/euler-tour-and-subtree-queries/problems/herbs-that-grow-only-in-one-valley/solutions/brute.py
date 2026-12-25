import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v])].append(v)
    herb = [0] + [int(x) for x in data[n + 1 : 2 * n + 1]]
    total = [0] * (n + 1)
    for v in range(1, n + 1):
        total[herb[v]] += 1
    at = 2 * n + 1
    for _ in range(q):
        kind, v = int(data[at]), int(data[at + 1])
        at += 2
        if kind == 1:
            c = int(data[at])
            at += 1
            total[herb[v]] -= 1
            herb[v] = c
            total[c] += 1
        else:
            inside, todo = {}, [v]
            while todo:
                u = todo.pop()
                inside[herb[u]] = inside.get(herb[u], 0) + 1
                todo.extend(kids[u])
            print(sum(1 for k in inside if inside[k] == total[k]))


main()
