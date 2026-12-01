import sys

# Brute force: mark the positions k, 2k, 3k, ... in a set first, then copy every position that is not marked.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
v = data[2:2 + n]
marked = set()
pos = k
while pos <= n:
    marked.add(pos)
    pos += k
kept = [v[p - 1] for p in range(1, n + 1) if p not in marked]
print(len(kept))
print(" ".join(kept))
