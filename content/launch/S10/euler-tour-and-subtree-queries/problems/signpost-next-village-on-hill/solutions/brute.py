import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        p = int(data[v])
        near[v].append(p)
        near[p].append(v)
    for i in range(q):
        u, t = int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])
        back = {t: t}
        todo = [t]
        while todo:
            v = todo.pop()
            for w in near[v]:
                if w not in back:
                    back[w] = v
                    todo.append(w)
        print(back[u])


main()
