import sys

# Plainly correct, O(n^2): repeatedly take out the best remaining point (smallest d, then x, then y).
data = sys.stdin.read().split()
hx, hy, n = int(data[0]), int(data[1]), int(data[2])
left = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
lines = []
while left:
    best = 0
    for j in range(1, len(left)):
        x, y = left[j]
        bx, by = left[best]
        dj = abs(x - hx) + abs(y - hy)
        db = abs(bx - hx) + abs(by - hy)
        if dj < db or (dj == db and (x < bx or (x == bx and y < by))):
            best = j
    x, y = left.pop(best)
    lines.append(f"{x} {y}")
print("\n".join(lines))
