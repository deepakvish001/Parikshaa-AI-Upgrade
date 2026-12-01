import sys
from itertools import combinations

# Plainly correct, without the greedy idea: for every budget try every subset size k
# from n down to 0, and every subset of that size; the first size with a subset whose
# total is <= b is the answer. Exponential, tiny tests only (n <= 8).
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
out = []
for j in range(q):
    b = int(data[2 + n + j])
    best = 0
    for k in range(n, 0, -1):
        if any(sum(c) <= b for c in combinations(p, k)):
            best = k
            break
    out.append(str(best))
print("\n".join(out))
