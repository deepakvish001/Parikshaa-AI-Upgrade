import sys

# Brute force: Python's built-in three-argument pow. Correct, but no recursion of our own.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(pow(int(data[1 + 2 * k]), int(data[2 + 2 * k]), 1000000007)) for k in range(t)))
