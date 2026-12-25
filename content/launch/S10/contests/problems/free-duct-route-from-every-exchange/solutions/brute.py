import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v, w = map(int, data[2 + 3 * i : 5 + 3 * i])
        near[u].append((v, w))
        near[v].append((u, w))
    answer = []
    for r in range(1, n + 1):
        parent = {r: (0, 0)}
        order = [r]
        for v in order:
            for u, w in near[v]:
                if u not in parent:
                    parent[u] = (v, w)
                    order.append(u)
        behind = {v: 0 for v in order}
        for v in order[1:]:
            at = v
            while at != r:
                behind[at] += 1
                at = parent[at][0]
        best = None
        for end in order:
            free = set()
            at = end
            while at != r:
                free.add(at)
                at = parent[at][0]
            cost = sum(parent[v][1] * ((behind[v] + k - 1) // k) for v in order[1:] if v not in free)
            if best is None or cost < best:
                best = cost
        answer.append(best)
    print(*answer)


main()
