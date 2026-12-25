import sys


data = list(map(int, sys.stdin.read().split()))
n, T = data[0], data[1]
t, v, d = data[2::3], data[3::3], data[4::3]
order = sorted(range(n), key=lambda i: t[i] / d[i] if d[i] else float("inf"))
best = [(0, ())] + [(-10**18, ())] * T
for i in order:
    for x in range(T, t[i] - 1, -1):
        value = best[x - t[i]][0] + v[i] - d[i] * x
        if value > best[x][0]:
            best[x] = (value, best[x - t[i]][1] + (i,))
total, chosen = max(best, key=lambda p: p[0])
left = [v[i] for i in range(n) if i not in set(chosen)]
print(total + max(left, default=0))
