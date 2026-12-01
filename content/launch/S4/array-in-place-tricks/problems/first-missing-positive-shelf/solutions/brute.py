import sys

# Plainly correct: try 1, 2, 3, ... and stop at the first number that is not a label.
# The labels go in a set, so each try is 1 lookup.
data = sys.stdin.read().split()
n = int(data[0])
labels = set(int(x) for x in data[1:1 + n])
k = 1
while k in labels:
    k += 1
print(k)
