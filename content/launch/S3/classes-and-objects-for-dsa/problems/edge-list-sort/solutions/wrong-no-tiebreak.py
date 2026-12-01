import sys

# Bug: sorts by the cost only. Python's sort is stable, so routes with the same cost stay in
# input order, not in the order of u and then v.
data = sys.stdin.buffer.read().split()
m = int(data[0])
edges = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(m)]
edges.sort(key=lambda e: e[2])
sys.stdout.write("\n".join(f"{u} {v} {w}" for u, v, w in edges) + "\n")
