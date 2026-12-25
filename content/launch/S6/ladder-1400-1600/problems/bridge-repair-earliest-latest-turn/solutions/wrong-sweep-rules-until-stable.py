import sys


def main():
    data = sys.stdin.read().split()
    n, m, x = int(data[0]), int(data[1]), int(data[2])
    rules = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    sizes = []
    for pairs in (rules, [(v, u) for u, v in rules]):
        inside = [False] * (n + 1)
        inside[x] = True
        changed = True
        while changed:
            changed = False
            for u, v in pairs:
                if inside[v] and not inside[u]:
                    inside[u] = True
                    changed = True
        sizes.append(sum(inside) - 1)
    waiting = [0] * (n + 1)
    after = [[] for _ in range(n + 1)]
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for a in order:
        for b in after[a]:
            waiting[b] -= 1
            if waiting[b] == 0:
                order.append(b)
    if len(order) < n:
        print(-1, -1)
    else:
        print(sizes[0] + 1, n - sizes[1])


main()
