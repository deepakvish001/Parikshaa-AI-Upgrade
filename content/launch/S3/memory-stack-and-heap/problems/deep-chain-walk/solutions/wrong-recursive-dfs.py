import sys

# Bug: a recursive DFS from the root. The recursion is as deep as the tree, and Python stops
# at about 1000 nested calls (RecursionError), so a chain of 10^5 nodes crashes.
data = sys.stdin.read().split()
n = int(data[0])
children = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    children[int(data[i - 1])].append(i)
depth = [0] * (n + 1)


def dfs(v, d):
    depth[v] = d
    for c in children[v]:
        dfs(c, d + 1)


dfs(1, 0)
print(" ".join(map(str, depth[1:])))
