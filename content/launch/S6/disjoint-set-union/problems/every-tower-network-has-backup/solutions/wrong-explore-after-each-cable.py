import sys


def main():
    data = iter(sys.stdin.read().split())
    n, g, m = int(next(data)), int(next(data)), int(next(data))
    powered = {int(next(data)) for _ in range(g)}
    near = [[] for _ in range(n + 1)]

    def ready():
        seen = set()
        for s in range(1, n + 1):
            if s in seen:
                continue
            seen.add(s)
            todo, ok = [s], False
            while todo:
                u = todo.pop()
                ok = ok or u in powered
                for v in near[u]:
                    if v not in seen:
                        seen.add(v)
                        todo.append(v)
            if not ok:
                return False
        return True

    if ready():
        print(0)
        return
    for i in range(1, m + 1):
        a, b = int(next(data)), int(next(data))
        near[a].append(b)
        near[b].append(a)
        if ready():
            print(i)
            return
    print(-1)


main()
