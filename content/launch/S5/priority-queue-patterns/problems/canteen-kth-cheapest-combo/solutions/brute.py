import sys

# Brute force: list every combo price, sort, and take the k-th.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
b = [int(x) for x in data[3 + n:3 + n + m]]
print(sorted(x + y for x in a for y in b)[k - 1])
