import sys

# Plainly correct: try every start shop and every block length from 1 to n, walking clockwise
# around the ring, and keep the largest total. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
best = None
for s in range(n):
    run = 0
    for length in range(1, n + 1):
        run += v[(s + length - 1) % n]
        if best is None or run > best:
            best = run
print(best)
