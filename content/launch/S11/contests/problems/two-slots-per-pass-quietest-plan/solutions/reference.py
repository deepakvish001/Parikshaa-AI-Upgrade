import sys


def min_noise(n, passes):
    # passes[i] = (d, a, p, b, q). Return the smallest possible largest noise, or -1.
    start, end, noise = [], [], []
    for d, a, p, b, q in passes:
        start += [a, b]
        end += [a + d - 1, b + d - 1]
        noise += [p, q]
    order = sorted(range(2 * n), key=start.__getitem__)

    def possible(limit):
        for i in range(n):
            if noise[2 * i] > limit and noise[2 * i + 1] > limit:
                return False
        live = [w for w in order if noise[w] <= limit]
        m = len(live)
        starts = [start[w] for w in live]
        total = 2 * n + 2 * m
        adj = [[] for _ in range(total)]
        none = list(range(2 * n, 2 * n + m)) + [w ^ 1 for w in live]
        some = list(range(2 * n + m, total)) + live
        for v in range(1, m):
            adj[none[v]] += (none[2 * v], none[2 * v + 1])
            adj[some[2 * v]].append(some[v])
            adj[some[2 * v + 1]].append(some[v])
        for w in range(2 * n):
            if noise[w] > limit:
                adj[w].append(w ^ 1)
        for i, w in enumerate(live):
            left = i + 1 + m
            right = bisect_right(starts, end[w]) + m
            while left < right:
                if left & 1:
                    adj[w].append(none[left])
                    adj[some[left]].append(w ^ 1)
                    left += 1
                if right & 1:
                    right -= 1
                    adj[w].append(none[right])
                    adj[some[right]].append(w ^ 1)
                left >>= 1
                right >>= 1
        seen = [0] * total
        low = [0] * total
        comp = [-1] * total
        stack = []
        clock = parts = 0
        for root in range(total):
            if seen[root]:
                continue
            clock += 1
            seen[root] = low[root] = clock
            stack.append(root)
            path = [(root, iter(adj[root]))]
            while path:
                x, rest = path[-1]
                for y in rest:
                    if not seen[y]:
                        clock += 1
                        seen[y] = low[y] = clock
                        stack.append(y)
                        path.append((y, iter(adj[y])))
                        break
                    if comp[y] < 0 and seen[y] < low[x]:
                        low[x] = seen[y]
                else:
                    path.pop()
                    if path and low[x] < low[path[-1][0]]:
                        low[path[-1][0]] = low[x]
                    if low[x] == seen[x]:
                        while True:
                            y = stack.pop()
                            comp[y] = parts
                            if y == x:
                                break
                        parts += 1
        if any(comp[2 * i] == comp[2 * i + 1] for i in range(n)):
            return False
        return all(comp[2 * n + v] != comp[2 * n + m + v] for v in range(1, m))

    values = sorted(set(noise))
    lo, hi = 0, len(values) - 1
    fine = possible(values[hi])  # viz: all
    if not fine:
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        fine = possible(values[mid])  # viz: try
        if fine:
            hi = mid
        else:
            lo = mid + 1
    return values[lo]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    passes = [tuple(data[1 + 5 * i: 6 + 5 * i]) for i in range(n)]
    print(min_noise(n, passes))


from bisect import bisect_right

main()
