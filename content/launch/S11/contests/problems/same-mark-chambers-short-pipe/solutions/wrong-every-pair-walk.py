import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    mark = [0] + data[1:n + 1]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[up[v]] + 1
    best = [-1] * (n + 1)
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if mark[i] != mark[j]:
                continue
            a, b = i, j
            while a != b:
                if depth[a] >= depth[b]:
                    a = up[a]
                else:
                    b = up[b]
            d = depth[i] + depth[j] - 2 * depth[a]
            while a:
                if best[a] == -1 or d < best[a]:
                    best[a] = d
                a = up[a]
    print(*best[1:])


main()
