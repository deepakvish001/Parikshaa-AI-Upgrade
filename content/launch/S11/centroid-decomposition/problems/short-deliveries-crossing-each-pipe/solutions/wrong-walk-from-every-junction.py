import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        a, b, w = d[2 + 3 * e:5 + 3 * e]
        adj[a].append((b, w, e))
        adj[b].append((a, w, e))
    load = [0] * (n - 1)
    for s in range(1, n + 1):
        order = [(s, 0, 0, -1)]
        for x, parent, far, edge in order:
            for y, w, e in adj[x]:
                if y != parent:
                    order.append((y, x, far + w, e))
        have = [0] * (n + 1)
        for x, parent, far, edge in reversed(order[1:]):
            if x > s and far <= k:
                have[x] += 1
            load[edge] += have[x]
            have[parent] += have[x]
    print(*load)


main()
