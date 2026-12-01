import sys
from itertools import permutations

# Brute force: try every order of the files; for each order the worst lateness is max(0, T - d) over the files.
# Keep the smallest. n! orders: fine for the small tests (n <= 8), hopeless for big ones.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    files = []
    for _ in range(n):
        files.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    best = None
    for order in permutations(files):
        clock = 0
        worst = 0
        for p, d in order:
            clock += p
            worst = max(worst, clock - d)
        if best is None or worst < best:
            best = worst
    out.append(str(best))
print("\n".join(out))
