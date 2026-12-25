import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    ends = data[3:3 + 2 * m]
    calls = data[3 + 2 * m:]
    near = [[] for _ in range(n + 1)]
    for e in range(m):
        u, v = ends[2 * e], ends[2 * e + 1]
        near[u].append((v, e))
        near[v].append((u, e))
    best, lost = 0, 0
    for cut in range(m):
        seen = [False] * (n + 1)
        seen[1] = True
        stack = [1]
        while stack:
            u = stack.pop()
            for v, e in near[u]:
                if e != cut and not seen[v]:
                    seen[v] = True
                    stack.append(v)
        count = 0
        for j in range(k):
            if seen[calls[2 * j]] != seen[calls[2 * j + 1]]:
                count += 1
        if count > lost:
            best, lost = cut + 1, count
    print(best, lost)


main()
