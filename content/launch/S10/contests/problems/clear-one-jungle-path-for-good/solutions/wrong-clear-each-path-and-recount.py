import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    paths = [tuple(data[i:i + 3]) for i in range(1, len(data), 3)]
    best = None
    for gone in range(n - 1):
        up = list(range(n + 1))
        size = [1] * (n + 1)

        def root(x):
            while up[x] != x:
                up[x] = up[up[x]]
                x = up[x]
            return x

        total = 0
        for w, i in sorted((0 if i == gone else paths[i][2], i) for i in range(n - 1)):
            a, b = root(paths[i][0]), root(paths[i][1])
            total += w * size[a] * size[b]
            if size[a] < size[b]:
                a, b = b, a
            up[b] = a
            size[a] += size[b]
        if best is None or total < best[0]:
            best = (total, gone + 1)
    print(*best)


main()
