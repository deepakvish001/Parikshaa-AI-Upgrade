import sys

# The simplest idea: keep the points in a list and compare each query with every point.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
pts = []
pos = 2
for _ in range(n):
    pts.append((int(data[pos]), int(data[pos + 1])))
    pos += 2
for _ in range(q):
    x, y = int(data[pos]), int(data[pos + 1])
    pos += 2
    print("YES" if any(px == x and py == y for px, py in pts) else "NO")
