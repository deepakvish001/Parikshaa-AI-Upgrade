import sys

# Plainly correct: for each family, look at every hall and keep the cheapest one that is big enough.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
halls = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
out = []
for j in range(q):
    g = int(data[2 + 2 * n + j])
    best = -1
    for c, r in halls:
        if c >= g and (best == -1 or r < best):
            best = r
    out.append(best)
print("\n".join(map(str, out)))
