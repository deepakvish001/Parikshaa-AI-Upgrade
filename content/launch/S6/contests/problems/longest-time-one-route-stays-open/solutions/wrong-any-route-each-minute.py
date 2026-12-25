import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
ways = [data[2 + 4 * i: 6 + 4 * i] for i in range(m)]
marks = sorted({w[2] for w in ways} | {w[3] + 1 for w in ways})
run = best = 0
for low, after in zip(marks, marks[1:]):
    group = list(range(n + 1))

    def root(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    for u, v, l, r in ways:
        if l <= low <= r:
            group[root(u)] = root(v)
    if root(1) == root(n):
        run += after - low
        best = max(best, run)
    else:
        run = 0
print(best)
