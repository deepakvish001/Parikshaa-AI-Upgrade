import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, c, q = data[0], data[1], data[2]
    a = [0] + data[3:3 + n]
    at = 3 + n
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        at += 2
        near[u].append(v)
        near[v].append(u)
    for _ in range(q):
        if data[at] == 1:
            a[data[at + 1]] = data[at + 2]
            at += 3
            continue
        u, v, x = data[at + 1], data[at + 2], data[at + 3]
        at += 4
        toward = {v: 0}
        order = [v]
        for node in order:
            for other in near[node]:
                if other not in toward:
                    toward[other] = node
                    order.append(other)
        while u:
            x = min(c, max(0, x + a[u]))
            u = toward[u]
        print(x)


main()
