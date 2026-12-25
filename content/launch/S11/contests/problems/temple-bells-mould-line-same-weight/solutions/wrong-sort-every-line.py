import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = [0] + data[2:2 + n]
    p = [0, 0] + data[2 + n:1 + 2 * n]
    at = 1 + 2 * n
    depth = [0] * (n + 1)
    for i in range(1, n + 1):
        depth[i] = depth[p[i]] + 1
    for _ in range(q):
        u, v, a, b = data[at:at + 4]
        at += 4
        line = []
        while u != v:
            if depth[u] < depth[v]:
                u, v = v, u
            line.append(w[u])
            u = p[u]
        line.append(w[u])
        line.sort()
        m = len(line)
        t = line[(m * b + a + b - 1) // (a + b) - 1]
        print(sum(a * (t - y) if y < t else b * (y - t) for y in line))


main()
