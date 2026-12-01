import sys

# Brute force: for every tank, walk downhill from it with a stack and count the tanks reached.
data = sys.stdin.read().split()
n = int(data[0])
parent = [0] + [int(x) for x in data[1:1 + n]]
children = [[] for _ in range(n + 1)]
for v in range(1, n + 1):
    if parent[v]:
        children[parent[v]].append(v)
reaches = []
for s in range(1, n + 1):
    count = 0
    stack = [s]
    while stack:
        v = stack.pop()
        count += 1
        for c in children[v]:
            if c > v:
                stack.append(c)
    reaches.append(count)
print(max(reaches), sum(reaches))
