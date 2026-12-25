import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    kind = [0] + data[2:2 + n]
    worth = [0] + data[2 + n:2 + 2 * n]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[2 + 2 * n + 2 * i:4 + 2 * n + 2 * i]
        near[u].append(v)
        near[v].append(u)
    best = -1

    def walk(cave, seen, total):
        nonlocal best
        if len(seen) == 6:
            best = max(best, total)
            return
        for other in near[cave]:
            if kind[other] not in seen:
                walk(other, seen | {kind[other]}, total + worth[other])

    for cave in range(1, n + 1):
        walk(cave, {kind[cave]}, worth[cave])
    print(best)


main()
