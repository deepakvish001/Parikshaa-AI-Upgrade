import sys

# Plainly correct: for every value, look at all earlier values and count the smaller ones.
# O(n^2), fine for the small tests.
data = sys.stdin.read().split()
n = int(data[0])
vals = [int(t) for t in data[1:1 + n]]
print(" ".join(str(sum(1 for w in vals[:i] if w < vals[i])) for i in range(n)))
