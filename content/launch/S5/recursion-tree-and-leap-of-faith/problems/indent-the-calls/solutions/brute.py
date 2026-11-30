import sys

sys.setrecursionlimit(10000)


# Brute force: first build the whole call tree as nested lists [n, child, child],
# then print it with an explicit stack and count its nodes.
def build(n):
    if n < 2:
        return [n]
    return [n, build(n - 1), build(n - 2)]


data = sys.stdin.read().split()
t = int(data[0])
lines = []
for q in range(t):
    root = build(int(data[1 + q]))
    stack = [(root, 0)]
    count = 0
    while stack:
        node, depth = stack.pop()
        lines.append("  " * depth + "walk(" + str(node[0]) + ")")
        count += 1
        # push the children in reverse so the first child is printed first
        for child in reversed(node[1:]):
            stack.append((child, depth + 1))
    lines.append("calls: " + str(count))
print("\n".join(lines))
