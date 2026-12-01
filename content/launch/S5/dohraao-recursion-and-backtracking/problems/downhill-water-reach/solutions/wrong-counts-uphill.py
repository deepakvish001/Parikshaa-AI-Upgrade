import sys

# Wrong: it adds the reach of every child, uphill or downhill, so it counts the whole pipe
# tree below a tank (its subtree size), as if the pumps were on.
data = sys.stdin.buffer.read().split()
n = int(data[0])
parent = [0] + [int(x) for x in data[1:1 + n]]
children = [[] for _ in range(n + 1)]
root = 0
for v in range(1, n + 1):
    if parent[v] == 0:
        root = v
    else:
        children[parent[v]].append(v)
order = [root]
for v in order:
    order.extend(children[v])
reach = [1] * (n + 1)
for v in reversed(order):
    if parent[v]:
        reach[parent[v]] += reach[v]
print(max(reach[1:]), sum(reach[1:]))
