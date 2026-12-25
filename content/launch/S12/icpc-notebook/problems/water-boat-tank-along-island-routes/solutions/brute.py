import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, C = data[:3]
    d = [0] + data[3:3 + n]
    near = [[] for _ in range(n + 1)]
    at = 3 + n
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        near[u].append(v)
        near[v].append(u)
        at += 2
    for _ in range(q):
        if data[at] == 2:
            d[data[at + 1]] = data[at + 2]
            at += 3
            continue
        u, v, w = data[at + 1:at + 4]
        at += 4
        back = {v: 0}
        stack = [v]
        while stack:
            x = stack.pop()
            for y in near[x]:
                if y not in back:
                    back[y] = x
                    stack.append(y)
        while u:
            w = min(C, max(0, w + d[u]))
            u = back[u]
        print(w)


main()
