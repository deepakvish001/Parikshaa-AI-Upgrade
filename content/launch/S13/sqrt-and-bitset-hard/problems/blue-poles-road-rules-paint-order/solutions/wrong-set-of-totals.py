import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, h = data[:3]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, c = data[3 + 3 * i:6 + 3 * i]
        near[u].append((v, c))
        near[v].append((u, c))
    colour = {}
    totals = {0}
    for start in range(1, n + 1):
        if start in colour:
            continue
        colour[start] = 0
        queue = [start]
        for u in queue:
            for v, c in near[u]:
                if v not in colour:
                    colour[v] = colour[u] ^ c
                    queue.append(v)
                elif colour[v] != colour[u] ^ c:
                    print(-1)
                    return
        x = sum(colour[u] for u in queue)
        y = len(queue) - x
        totals = {t + x for t in totals} | {t + y for t in totals}
    print(len(totals), min(totals, key=lambda t: (abs(t - h), t)))


main()
