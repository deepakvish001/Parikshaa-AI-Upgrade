import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m, s = data[0], data[1], data[2]
    x = data[3:n + 3]
    tracks = [(data[n + 3 + 2 * j] - 1, data[n + 4 + 2 * j] - 1) for j in range(m)]
    need = {s - 1} | {v for t in tracks for v in t}
    best = None
    for times in itertools.product(range(3), repeat=n - 1):
        cost = sum(t * (x[i + 1] - x[i]) for i, t in enumerate(times))
        if best is not None and cost >= best:
            continue
        deg = [0] * n
        near = [[] for _ in range(n)]
        for u, v in tracks:
            deg[u] += 1
            deg[v] += 1
            near[u].append(v)
            near[v].append(u)
        for i, t in enumerate(times):
            deg[i] += t
            deg[i + 1] += t
            if t:
                near[i].append(i + 1)
                near[i + 1].append(i)
        if any(d % 2 for d in deg):
            continue
        seen = {s - 1}
        stack = [s - 1]
        while stack:
            for v in near[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        if need <= seen:
            best = cost
    print(best)


import itertools

main()
