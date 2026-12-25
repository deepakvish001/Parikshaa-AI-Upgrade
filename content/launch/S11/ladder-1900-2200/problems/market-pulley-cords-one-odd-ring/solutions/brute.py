import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    best = 0
    for mask in range(1 << m):
        chosen = [edges[i] for i in range(m) if mask >> i & 1]
        total = sum(e[2] for e in chosen)
        if total <= best:
            continue
        near = [[] for _ in range(n + 1)]
        for a, b, _ in chosen:
            near[a].append(b)
            near[b].append(a)
        colour = [None] * (n + 1)
        fine = True
        for s in range(1, n + 1):
            if colour[s] is not None:
                continue
            colour[s] = 0
            todo = [s]
            nodes, ends, clash = 0, 0, False
            while todo:
                x = todo.pop()
                nodes += 1
                ends += len(near[x])
                for y in near[x]:
                    if colour[y] is None:
                        colour[y] = 1 - colour[x]
                        todo.append(y)
                    elif colour[y] == colour[x]:
                        clash = True
            cords = ends // 2
            if cords > nodes or (cords == nodes and not clash):
                fine = False
        if fine:
            best = total
    print(best)


main()
