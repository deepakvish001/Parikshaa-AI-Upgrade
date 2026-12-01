import sys
from itertools import product

# Brute force: try all 3^n places for the weights (right pan, dal pan, box).
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
count = 0
for places in product((1, -1, 0), repeat=n):
    if sum(p * v for p, v in zip(places, w)) == x:
        count += 1
print(count)
