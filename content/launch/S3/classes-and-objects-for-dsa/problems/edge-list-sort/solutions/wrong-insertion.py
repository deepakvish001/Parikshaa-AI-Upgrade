import sys

# Bug: a hand-written insertion sort. It is correct, but it moves each route past every larger
# route before it: about m^2 / 4 steps, which is 3.6 * 10^8 for m = 38000. Far too slow.
data = sys.stdin.buffer.read().split()
m = int(data[0])
edges = [(int(data[3 + 3 * i]), int(data[1 + 3 * i]), int(data[2 + 3 * i])) for i in range(m)]
for i in range(1, m):
    cur = edges[i]
    j = i - 1
    while j >= 0 and edges[j] > cur:
        edges[j + 1] = edges[j]
        j -= 1
    edges[j + 1] = cur
sys.stdout.write("\n".join(f"{u} {v} {w}" for w, u, v in edges) + "\n")
