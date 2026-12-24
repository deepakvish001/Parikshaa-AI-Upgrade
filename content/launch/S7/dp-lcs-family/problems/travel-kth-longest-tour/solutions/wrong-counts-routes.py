import sys


def main():
    a, b, k = sys.stdin.read().split()
    k = int(k)
    n, m = len(a), len(b)
    size = [[0] * (m + 1) for _ in range(n + 1)]
    ways = [[1] * (m + 1) for _ in range(n + 1)]
    first = [[""] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            options = []
            if a[i] == b[j]:
                options.append((size[i + 1][j + 1] + 1, a[i], i + 1, j + 1))
            options.append((size[i + 1][j], "", i + 1, j))
            options.append((size[i][j + 1], "", i, j + 1))
            size[i][j] = max(o[0] for o in options)
            ways[i][j] = sum(ways[p][q] for s, _, p, q in options if s == size[i][j])
    if size[0][0] == 0 or k > ways[0][0]:
        print(-1)
        return
    i = j = 0
    out = ""
    while size[i][j]:
        options = []
        if a[i] == b[j] and size[i + 1][j + 1] + 1 == size[i][j]:
            options.append((a[i], i + 1, j + 1))
        if size[i + 1][j] == size[i][j]:
            options.append(("", i + 1, j))
        if size[i][j + 1] == size[i][j]:
            options.append(("", i, j + 1))
        for c, p, q in options:
            if k > ways[p][q]:
                k -= ways[p][q]
            else:
                out += c
                i, j = p, q
                break
    print(out)


main()
