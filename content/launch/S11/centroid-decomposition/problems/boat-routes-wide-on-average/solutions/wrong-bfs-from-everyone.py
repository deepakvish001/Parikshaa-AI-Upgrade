import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, t = next(data), next(data)
    near = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v, w = next(data), next(data), next(data)
        near[u - 1].append((v - 1, w))
        near[v - 1].append((u - 1, w))
    total = 0
    for a in range(n):
        stack = [(a, -1, 0, 0)]
        while stack:
            x, parent, wide, edges = stack.pop()
            if x > a and wide >= t * edges:
                total += 1
            for y, w in near[x]:
                if y != parent:
                    stack.append((y, x, wide + w, edges + 1))
    print(total)


main()
