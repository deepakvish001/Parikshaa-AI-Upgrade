import sys
from itertools import permutations

# Brute force: one queen per row and per column is a permutation of the columns. permutations(range(n))
# gives them in dictionary order. Keep the ones where no two queens share a diagonal.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    good = [p for p in permutations(range(n))
            if len({r + p[r] for r in range(n)}) == n and len({r - p[r] for r in range(n)}) == n]
    out.append(str(len(good)))
    out.append(" ".join(str(c + 1) for c in good[0]) if good else "none")
print("\n".join(out))
