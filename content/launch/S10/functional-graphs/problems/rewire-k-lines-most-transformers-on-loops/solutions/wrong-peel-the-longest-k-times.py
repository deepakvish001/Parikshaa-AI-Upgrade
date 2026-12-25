import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    to = [0] + data[2:]
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for v in order:
        waiting[to[v]] -= 1
        if waiting[to[v]] == 0:
            order.append(to[v])
    used = [True] * (n + 1)
    for v in order:
        used[v] = False
    total = n - len(order)
    for _ in range(k):
        depth = [0] * (n + 1)
        best = 0
        for v in reversed(order):
            if not used[v]:
                depth[v] = depth[to[v]] + 1
                if best == 0 or depth[v] > depth[best]:
                    best = v
        if best == 0:
            break
        total += depth[best]
        x = best
        while not used[x]:
            used[x] = True
            x = to[x]
    print(total)


main()
