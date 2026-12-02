import sys

# Plainly correct: for every room, look at every router and take the nearest one. The range
# must reach the room whose nearest router is the furthest away.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
print(max(min(abs(x - y) for y in b) for x in a))
