import sys
from itertools import combinations

# Plainly correct: try every 4 packets i < j < k < l and count the sets whose total is t.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
print(sum(1 for q in combinations(w, 4) if sum(q) == t))
