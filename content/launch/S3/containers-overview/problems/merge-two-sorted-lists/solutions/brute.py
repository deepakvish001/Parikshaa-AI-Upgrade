import sys

# Plainly correct: put both lists together and sort the whole thing. It ignores that the
# lists are already sorted, so it does more work than needed, but it cannot get the order wrong.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
numbers = [int(t) for t in data[2:2 + n + m]]
numbers.sort()
print(" ".join(map(str, numbers)))
