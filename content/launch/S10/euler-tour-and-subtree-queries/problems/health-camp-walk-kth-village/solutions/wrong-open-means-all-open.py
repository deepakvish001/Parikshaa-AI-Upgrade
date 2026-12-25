import sys
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[int(data[v])].append(v)
order, stack = [], [1]
while stack:
    v = stack.pop()
    order.append(v)
    stack.extend(reversed(kids[v]))
tin = [0] * (n + 1)
size = [1] * (n + 1)
for i, v in enumerate(order):
    tin[v] = i
for v in reversed(order[1:]):
    size[int(data[v])] += size[v]
shown = bytearray([1]) * n
closed = [False] * (n + 1)
for j in range(q):
    kind, x = int(data[n + 1 + 2 * j]), int(data[n + 2 + 2 * j])
    if kind == 1:
        closed[x] = not closed[x]
        shown[tin[x] : tin[x] + size[x]] = bytes([0 if closed[x] else 1]) * size[x]
    else:
        walk = [v for v, s in zip(order, shown) if s] if x <= n else []
        print(walk[x - 1] if x <= len(walk) else -1)
