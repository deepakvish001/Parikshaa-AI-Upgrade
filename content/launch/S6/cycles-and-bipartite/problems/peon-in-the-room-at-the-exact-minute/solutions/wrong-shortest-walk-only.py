import sys


def can_be_there(n, corridors, bells):
    adj = [[] for _ in range(n + 1)]
    for u, v in corridors:
        adj[u].append(v)
        adj[v].append(u)
    best = [-1] * (2 * n + 2)
    best[2] = 0
    order = [2]
    for state in order:
        u, p = state // 2, state % 2
        for v in adj[u]:
            nxt = 2 * v + 1 - p
            if best[nxt] < 0:
                best[nxt] = best[state] + 1  # viz: reach
                order.append(nxt)
    out = []
    for r, t in bells:
        short = [x for x in (best[2 * r], best[2 * r + 1]) if x >= 0]
        first = min(short) if short and (t - min(short)) % 2 == 0 else -1
        ok = 0 <= first <= t and (t == 0 or bool(adj[1]))
        out.append("Y" if ok else "N")
    return "".join(out)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    corridors = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    base = 3 + 2 * m
    bells = [(data[base + 2 * j], data[base + 1 + 2 * j]) for j in range(q)]
    print(can_be_there(n, corridors, bells))


main()
