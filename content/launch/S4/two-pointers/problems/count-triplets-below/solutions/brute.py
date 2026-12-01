import sys
from itertools import combinations

# Plainly correct: try every 3 different questions i < j < k and count the sets whose total
# time is strictly less than x.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
t = [int(v) for v in data[2:2 + n]]
print(sum(1 for a, b, c in combinations(t, 3) if a + b + c < x))
