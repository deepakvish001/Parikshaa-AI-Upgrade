import sys

# Plainly correct: compare every bus of route A with every bus of route B.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
print(min(abs(x - y) for x in a for y in b))
