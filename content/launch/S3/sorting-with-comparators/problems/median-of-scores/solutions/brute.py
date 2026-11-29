import sys

# Plainly correct, O(n^2) and no sorting: the median is a score x with at most n // 2 scores
# strictly below it and at most n // 2 scores strictly above it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
h = n // 2
for x in a:
    below = sum(1 for y in a if y < x)
    above = sum(1 for y in a if y > x)
    if below <= h and above <= h:
        print(x)
        break
