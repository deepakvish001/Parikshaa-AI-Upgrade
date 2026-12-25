import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for j in range(1, n):
        x, y, length = next(data), next(data), next(data)
        near[x].append((y, length, j))
        near[y].append((x, length, j))
    for _ in range(q):
        v, k = next(data), next(data)
        broken = {next(data) for _ in range(k)}
        best = 0
        stack = [(v, 0, 0)]
        while stack:
            x, parent, far = stack.pop()
            if far > best:
                best = far
            for y, length, j in near[x]:
                if y != parent and j not in broken:
                    stack.append((y, x, far + length))
        print(best)


main()
