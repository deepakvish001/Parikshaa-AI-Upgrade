import sys
from itertools import permutations

# Plainly correct for n <= 8: try every order, keep the smallest total of finish times;
# among the orders with that total, keep the lexicographically smallest list of indices
# (that is the order where equal times keep their input order).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    p = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    best = None
    for perm in permutations(range(n)):
        fin = total = 0
        for i in perm:
            fin += p[i]
            total += fin
        if best is None or (total, perm) < best:
            best = (total, perm)
    lines.append(str(best[0]))
    lines.append(" ".join(str(i + 1) for i in best[1]))
print("\n".join(lines))
