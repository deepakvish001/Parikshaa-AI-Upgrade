import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    length = [0, 0] + [next(data) for _ in range(n - 1)]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        near[i].append((parent[i], length[i]))
        near[parent[i]].append((i, length[i]))
    for _ in range(m):
        k = next(data)
        poles = [next(data) for _ in range(k)]
        listed = set(poles)
        total = 0
        for start in poles:
            best = None
            stack = [(start, 0, 0)]
            while stack:
                at, came, dist = stack.pop()
                if at != start and at in listed and (best is None or dist < best):
                    best = dist
                for other, size in near[at]:
                    if other != came:
                        stack.append((other, at, dist + size))
            total += best
        print(total)


main()
