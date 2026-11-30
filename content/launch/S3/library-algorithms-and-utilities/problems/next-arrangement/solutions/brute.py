import sys
from itertools import permutations

# Plainly correct for small n: list every different arrangement, sort them in dictionary
# order, and take the one after the given row (or the first one, with WRAPPED).
data = sys.stdin.read().split()
n = int(data[0])
a = tuple(int(v) for v in data[1:1 + n])
every = sorted(set(permutations(a)))
k = every.index(a)
if k + 1 < len(every):
    print(" ".join(map(str, every[k + 1])))
else:
    print(" ".join(map(str, every[0])))
    print("WRAPPED")
