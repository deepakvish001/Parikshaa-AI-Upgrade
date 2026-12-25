import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[1]
    at = 2
    graph = {}
    thrown = 0
    for _ in range(q):
        kind, a, b = data[at:at + 3]
        at += 3
        seen = {a: 0}
        todo = [a]
        for u in todo:
            for v, d in graph.get(u, []):
                if v not in seen:
                    seen[v] = seen[u] + d
                    todo.append(v)
        if kind == 2:
            print(seen[b] if b in seen else "?")
            continue
        w = data[at]
        at += 1
        if b in seen and seen[b] != w:
            thrown += 1
        else:
            graph.setdefault(a, []).append((b, w))
            graph.setdefault(b, []).append((a, -w))
    print(thrown)


main()
