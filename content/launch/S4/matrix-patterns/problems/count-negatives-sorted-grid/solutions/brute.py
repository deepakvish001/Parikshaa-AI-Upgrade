import sys

# Plainly correct: look at every cell and count the ones below 0.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
print(sum(1 for x in data[2:2 + n * m] if int(x) < 0))
