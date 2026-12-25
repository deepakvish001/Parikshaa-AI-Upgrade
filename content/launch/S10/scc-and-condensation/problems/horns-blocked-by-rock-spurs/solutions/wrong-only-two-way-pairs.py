import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    bad = [set() for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        bad[u].add(v)
        bad[v].add(u)
    left = set(range(1, n + 1))
    sizes = []
    while left:
        todo = [left.pop()]
        size = 1
        while todo:
            u = todo.pop()
            near = [v for v in left if v not in bad[u]]
            for v in near:
                left.remove(v)
            todo.extend(near)
            size += len(near)
        sizes.append(size)
    heralds = sizes[0] if len(sizes) == 1 else sum(1 for u in range(1, n + 1) if not bad[u])
    print(len(sizes), heralds, max(sizes))


main()
