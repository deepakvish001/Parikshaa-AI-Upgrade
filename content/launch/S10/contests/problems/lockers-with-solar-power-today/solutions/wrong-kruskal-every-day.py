import sys

data = list(map(int, sys.stdin.read().split()))
n, m, q = data[0], data[1], data[2]
cables = sorted((data[5 + 3 * j], data[3 + 3 * j], data[4 + 3 * j]) for j in range(m))
at = 3 + 3 * m
out = []
for _ in range(q):
    k = data[at]
    root = list(range(n + 1))
    for x in data[at + 1:at + 1 + k]:
        root[x] = 0
    at += 1 + k
    cost = 0
    for c, a, b in cables:
        while root[a] != a:
            root[a] = root[root[a]]
            a = root[a]
        while root[b] != b:
            root[b] = root[root[b]]
            b = root[b]
        if a != b:
            root[a] = b
            cost += c
    out.append(cost)
print("\n".join(map(str, out)))
