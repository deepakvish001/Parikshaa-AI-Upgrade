import sys

# Brute force: Python's str.count, no recursion.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(data[1 + 2 * k].count(data[2 + 2 * k])) for k in range(t)))
