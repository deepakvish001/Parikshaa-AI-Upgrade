import sys
from itertools import permutations

# Plainly correct: make every order of the n boxes, keep each different row of prices once in
# a set, and test every row. The smallest row that passes is min() of the good rows.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
vals = [int(x) for x in data[2:2 + n]]
rows = set(permutations(vals))
good = [r for r in rows if all(abs(r[i] - r[i + 1]) >= d for i in range(n - 1))]
print(len(good))
print(" ".join(map(str, min(good))) if good else "NONE")
