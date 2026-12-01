import sys

# Brute force: sort every student by (distance, roll) and take the first k.
data = sys.stdin.read().split()
n, k, T = int(data[0]), int(data[1]), int(data[2])
h = [int(x) for x in data[3:3 + n]]
order = sorted(range(1, n + 1), key=lambda r: (abs(h[r - 1] - T), r))
print(" ".join(map(str, order[:k])))
