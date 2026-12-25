import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
ways = [data[2 + 4 * i: 6 + 4 * i] for i in range(m)]
best = 0
for start in sorted({w[2] for w in ways}):
    for stop in sorted({w[3] for w in ways}):
        if stop - start + 1 <= best:
            continue
        near = [[] for _ in range(n + 1)]
        for u, v, l, r in ways:
            if l <= start and r >= stop:
                near[u].append(v)
                near[v].append(u)
        seen = {1}
        stack = [1]
        while stack:
            at = stack.pop()
            for to in near[at]:
                if to not in seen:
                    seen.add(to)
                    stack.append(to)
        if n in seen:
            best = stop - start + 1
print(best)
