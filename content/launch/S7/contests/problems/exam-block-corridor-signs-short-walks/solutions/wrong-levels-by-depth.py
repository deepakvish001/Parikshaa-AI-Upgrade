import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        near[a].append((b, 0))
        near[b].append((a, 1))
    seen = [False] * (n + 1)
    seen[1] = True
    order = [(1, 0)]
    edges = []
    for u, d in order:
        for v, turned in near[u]:
            if not seen[v]:
                seen[v] = True
                order.append((v, d + 1))
                edges.append((d, turned))
    best = n
    for shift in range(k + 1):
        bad = 0
        for d, turned in edges:
            up = (d + shift) % (k + 1) < (d + 1 + shift) % (k + 1)
            if up == (turned == 1):
                bad += 1
        best = min(best, bad)
    print(best if n > 1 else 0)


main()
