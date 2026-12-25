import sys

n, m, C, s = map(int, sys.stdin.readline().split())
t = list(map(int, sys.stdin.readline().split()))
g = list(map(int, sys.stdin.readline().split()))
rules = [tuple(int(v) - 1 for v in sys.stdin.readline().split()) for _ in range(m)]
done, workers, used, last = set(), 1, 0, 0
while len(done) < n:
    ready = [j for j in range(n) if j not in done and all(x in done for x, y in rules if y == j)]
    fit = [j for j in ready if used + t[j] + (s if last and g[j] != last else 0) <= C]
    if not fit:
        workers, used, last = workers + 1, 0, 0
        continue
    j = max(fit, key=lambda j: (g[j] == last, t[j]))
    used += t[j] + (s if last and g[j] != last else 0)
    last = g[j]
    done.add(j)
print(workers)
