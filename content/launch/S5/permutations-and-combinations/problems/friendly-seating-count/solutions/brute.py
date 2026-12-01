import sys
from itertools import permutations

# Brute force: try all n! orders of the friends and count the ones where every two
# neighbours differ by at most d.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
count = 0
for order in permutations(range(n)):
    if all(abs(h[order[j]] - h[order[j + 1]]) <= d for j in range(n - 1)):
        count += 1
print(count)
