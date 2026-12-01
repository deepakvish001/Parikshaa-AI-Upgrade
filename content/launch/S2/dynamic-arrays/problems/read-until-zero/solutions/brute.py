import sys

# Brute force: find where the 0 marker is, cut the tokens there, and reverse them with a slice.
data = sys.stdin.read().split()
k = data.index("0")
numbers = data[:k]
print(k)
print(" ".join(numbers[::-1]))
