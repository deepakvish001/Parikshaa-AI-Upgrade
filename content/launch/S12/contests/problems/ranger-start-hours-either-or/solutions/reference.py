import sys


def latest_start(n, notes):
    # notes: list of (a, s, p, b, t, q) with s and t equal to ">=" or "<=".
    cuts = set()
    for a, s, p, b, t, q in notes:
        for who, sign, hour in ((a, s, p), (b, t, q)):
            cut = hour if sign == ">=" else hour + 1
            if cut > 0:
                cuts.add((who, cut))
    cuts = sorted(cuts)
    index = {key: k for k, key in enumerate(cuts)}
    size = 2 * len(cuts)
    graph = [[] for _ in range(size)]
    for a, s, p, b, t, q in notes:
        if (s == ">=" and p == 0) or (t == ">=" and q == 0):
            continue
        u = 2 * index[a, p] if s == ">=" else 2 * index[a, p + 1] + 1
        v = 2 * index[b, q] if t == ">=" else 2 * index[b, q + 1] + 1  # viz: note
        graph[u ^ 1].append(v)
        graph[v ^ 1].append(u)
    for k in range(len(cuts) - 1):
        if cuts[k][0] == cuts[k + 1][0]:
            graph[2 * k + 2].append(2 * k)
            graph[2 * k + 1].append(2 * k + 3)

    def possible(limit):
        late = [2 * k for k, (who, cut) in enumerate(cuts) if cut > limit]
        for node in late:
            graph[node].append(node + 1)
        seen = [0] * size
        low = [0] * size
        part = [0] * size
        stack = []
        clock = parts = 0
        for root in range(size):
            if seen[root]:
                continue
            clock += 1
            seen[root] = low[root] = clock
            stack.append(root)
            work = [(root, iter(graph[root]))]
            while work:
                node, rest = work[-1]
                for nxt in rest:
                    if not seen[nxt]:
                        clock += 1
                        seen[nxt] = low[nxt] = clock
                        stack.append(nxt)
                        work.append((nxt, iter(graph[nxt])))
                        break
                    if not part[nxt] and seen[nxt] < low[node]:
                        low[node] = seen[nxt]
                else:
                    work.pop()
                    if work and low[node] < low[work[-1][0]]:
                        low[work[-1][0]] = low[node]
                    if low[node] == seen[node]:
                        parts += 1
                        while True:
                            x = stack.pop()
                            part[x] = parts
                            if x == node:
                                break
        for node in late:
            graph[node].pop()
        return all(part[k] != part[k + 1] for k in range(0, size, 2))

    limits = sorted({0} | {cut for who, cut in cuts})
    if not possible(limits[-1]):
        return -1
    low_at, high_at = 0, len(limits) - 1
    while low_at < high_at:
        mid = (low_at + high_at) // 2
        if possible(limits[mid]):
            high_at = mid
        else:
            low_at = mid + 1
    return limits[low_at]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    notes = []
    for i in range(2, 2 + 6 * m, 6):
        a, s, p, b, t, q = data[i:i + 6]
        notes.append((int(a), s, int(p), int(b), t, int(q)))
    print(latest_start(n, notes))


main()
