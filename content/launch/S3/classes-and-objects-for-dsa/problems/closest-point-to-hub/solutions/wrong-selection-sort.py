import sys

# Bug (speed): the order is right, but selection sort compares every remaining pair: about n^2 / 2 steps,
# which is 8 * 10^8 comparisons for n = 4 * 10^4.
data = sys.stdin.buffer.read().split()
hx, hy, n = int(data[0]), int(data[1]), int(data[2])
pts = []
for i in range(n):
    x, y = int(data[3 + 2 * i]), int(data[4 + 2 * i])
    pts.append((abs(x - hx) + abs(y - hy), x, y))
for i in range(n):
    best = i
    for j in range(i + 1, n):
        if pts[j] < pts[best]:
            best = j
    pts[i], pts[best] = pts[best], pts[i]
sys.stdout.write("\n".join(f"{x} {y}" for _, x, y in pts) + "\n")
