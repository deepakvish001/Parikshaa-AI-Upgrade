import sys

# Plainly correct: count x and y by looking at every amount. O(n * q), fine for small tests.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
lines = []
for j in range(q):
    x, y = int(data[2 + n + 2 * j]), int(data[3 + n + 2 * j])
    cx = sum(1 for v in a if v == x)
    cy = sum(1 for v in a if v == y)
    lines.append(f"{cx + cy} {'YES' if cx > cy else 'NO'}")
print("\n".join(lines))
