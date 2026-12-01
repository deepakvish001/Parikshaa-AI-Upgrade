import sys

# Plainly correct: square every change, then sort the squares.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, sorted(x * x for x in a))))
