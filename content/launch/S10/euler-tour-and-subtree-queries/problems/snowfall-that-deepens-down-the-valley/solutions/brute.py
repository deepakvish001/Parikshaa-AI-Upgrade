import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v])].append(v)
    snow = [0] * (n + 1)
    at = n + 1
    for _ in range(q):
        kind, v = int(data[at]), int(data[at + 1])
        at += 2
        if kind == 1:
            x, k = int(data[at]), int(data[at + 1])
            at += 2
            todo = [(v, 0)]
            while todo:
                u, s = todo.pop()
                snow[u] += x + k * s
                todo.extend((c, s + 1) for c in kids[u])
        else:
            total, todo = 0, [v]
            while todo:
                u = todo.pop()
                total += snow[u]
                todo.extend(kids[u])
            print(total)


main()
