import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(d), next(d), next(d)
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b = next(d), next(d)
        adj[a].append(b)
        adj[b].append(a)
    for _ in range(q):
        s, t = next(d), next(d)
        kinds = set()
        if s == t:
            kinds.add(0)
        path = [s]
        used = {s}
        todo = [iter(adj[s])]
        while todo and s != t and len(kinds) < 2:
            for y in todo[-1]:
                if y == t:
                    kinds.add(len(path) % 2)
                elif y not in used:
                    used.add(y)
                    path.append(y)
                    todo.append(iter(adj[y]))
                    break
            else:
                todo.pop()
                used.discard(path.pop())
        print(2 if len(kinds) == 2 else kinds.pop())


main()
