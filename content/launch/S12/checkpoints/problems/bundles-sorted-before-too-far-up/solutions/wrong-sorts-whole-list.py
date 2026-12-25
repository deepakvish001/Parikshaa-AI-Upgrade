import sys

def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[int(d[4 * i - 3])] + 1
    waiting = [[] for _ in range(n + 1)]
    total = 0
    for u in range(n, 0, -1):
        p, a, c, k = map(int, d[4 * u - 3:4 * u + 1])
        items = waiting[u]
        items.append([max(0, depth[u] - k), a])
        items.sort(key=lambda x: -x[0])
        for item in items:
            used = min(c, item[1])
            c -= used
            item[1] -= used
            total += used
        if p:
            waiting[p] = waiting[p] + [x for x in items if x[1] and x[0] < depth[u]]
    print(total)

main()
