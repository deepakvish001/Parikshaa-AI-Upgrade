import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, need = data[:4]
    shops = data[4:4 + s]
    rest = data[4 + s:]
    g = [[] for _ in range(n + 1)]
    top = 0
    for i in range(m):
        u, v, w = rest[3 * i:3 * i + 3]
        g[u].append((v, w))
        g[v].append((u, w))
        top |= w
    for have in range(top + 1):
        seen = {1}
        todo = [1]
        while todo:
            x = todo.pop()
            for y, w in g[x]:
                if w | have == have and y not in seen:
                    seen.add(y)
                    todo.append(y)
        if sum(c in seen for c in shops) >= need:
            print(have)
            return
    print(-1)


main()
