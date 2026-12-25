import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pipes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    good = []
    for cap in range(m):
        adj = {}
        for i, (u, v) in enumerate(pipes):
            if i != cap:
                adj.setdefault(u, []).append(v)
                adj.setdefault(v, []).append(u)
        if sum(len(a) % 2 for a in adj.values()) > 2:
            continue
        if adj:
            start = next(iter(adj))
            seen = {start}
            todo = [start]
            while todo:
                x = todo.pop()
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            if len(seen) != len(adj):
                continue
        good.append(cap + 1)
    print(len(good))
    if good:
        print(*good)


main()
