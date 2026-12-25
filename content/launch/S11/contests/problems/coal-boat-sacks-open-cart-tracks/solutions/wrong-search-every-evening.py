import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    g = [set() for _ in range(n + 1)]
    total = [0] * (n + 1)
    for i in range(q):
        u, v, c = d[2 + 3 * i:5 + 3 * i]
        if v in g[u]:
            g[u].remove(v)
            g[v].remove(u)
        else:
            g[u].add(v)
            g[v].add(u)
        seen = {1}
        todo = [1]
        for x in todo:
            total[x] += c
            for y in g[x]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
    print(*total[1:])


main()
