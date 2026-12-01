import sys
from itertools import combinations

# Plainly correct for small n: try subsets from the largest size down and print the first that fits.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n, B = int(data[pos]), int(data[pos + 1])
    p = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    best = ()
    for k in range(n, 0, -1):
        for idx in combinations(range(n), k):
            if sum(p[i] for i in idx) <= B:
                best = idx
                break
        if best:
            break
    lines.append(" ".join([str(len(best))] + [str(i + 1) for i in best]))
print("\n".join(lines))
