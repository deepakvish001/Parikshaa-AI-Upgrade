import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = data[1:1 + n]
    near = [[] for _ in range(n)]
    for k in range(1 + n, len(data), 3):
        u, v, w = data[k] - 1, data[k + 1] - 1, data[k + 2]
        near[u].append((v, w))
        near[v].append((u, w))
    total = 0
    for s in range(n):
        stack = [(s, -1, 0)]
        while stack:
            x, p, d = stack.pop()
            if x > s and d <= r[x]:
                total += 1
            for y, w in near[x]:
                if y != p and d + w <= r[s]:
                    stack.append((y, x, d + w))
    print(total)


main()
