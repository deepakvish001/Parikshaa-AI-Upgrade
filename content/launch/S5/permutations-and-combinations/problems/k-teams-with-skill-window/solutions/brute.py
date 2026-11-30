import sys
from itertools import combinations

# Brute force: try every team of exactly k players and check its total.
data = sys.stdin.read().split()
n, k, low, high = int(data[0]), int(data[1]), int(data[2]), int(data[3])
a = [int(x) for x in data[4:4 + n]]
print(sum(1 for team in combinations(a, k) if low <= sum(team) <= high))
