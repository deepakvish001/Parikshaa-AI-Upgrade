import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1
    for _ in range(q):
        x, a, b, u, v, k = data[at:at + 6]
        at += 6
        near = [[] for _ in range(n + 1)]
        lines = [(i, parent[i]) for i in range(2, n + 1) if i != x]
        lines.append((a, b))
        for s, t in lines:
            near[s].append(t)
            near[t].append(s)
        back = {v: 0}
        todo = [v]
        for s in todo:
            for t in near[s]:
                if t not in back:
                    back[t] = s
                    todo.append(t)
        if u not in back:
            print(-1)
            continue
        route = [u]
        while route[-1] != v:
            route.append(back[route[-1]])
        print(route[k] if k < len(route) else -1)


main()
