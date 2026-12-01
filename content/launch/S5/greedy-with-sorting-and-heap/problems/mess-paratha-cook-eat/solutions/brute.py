import sys
from itertools import permutations

# Brute force: try every order of the plates and keep the earliest moment when the last friend is done.
# n! orders: fine for the small tests (n <= 8), hopeless for big ones.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    plates = []
    for _ in range(n):
        plates.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    best = None
    for order in permutations(plates):
        clock = 0
        last = 0
        for c, e in order:
            clock += c
            last = max(last, clock + e)
        if best is None or last < best:
            best = last
    out.append(str(best))
print("\n".join(out))
