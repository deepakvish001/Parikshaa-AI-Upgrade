import sys

# Plainly correct: read the 3 lines with readline, one after another, and use sum() and max().
first = sys.stdin.readline()
n = int(first)
points = [int(t) for t in sys.stdin.readline().split()]
name = sys.stdin.readline().rstrip("\n").rstrip("\r")
assert len(points) == n
print(name)
print(sum(points), max(points))
