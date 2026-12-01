import sys
from itertools import permutations

# Plainly correct for small n: try every order of the bags. permutations() lists the orders in
# dictionary order, so the first order with the least total is the one to print.
data = sys.stdin.read().split()
n = int(data[0])
t = [int(x) for x in data[1:1 + 2 * n:2]]
w = [int(x) for x in data[2:2 + 2 * n:2]]
best = None
best_order = None
for p in permutations(range(n)):
    time = 0
    total = 0
    for j in p:
        time += t[j]
        total += w[j] * time
    if best is None or total < best:
        best = total
        best_order = p
print(best)
print(" ".join(str(j + 1) for j in best_order))
