import sys

# Bug: the perimeter is taken as width + height, which is only half of the way around.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    x1, y1, x2, y2 = map(int, data[1 + 4 * i: 5 + 4 * i])
    w, h = x2 - x1, y2 - y1
    lines.append(f"{w * h} {w + h}")
print("\n".join(lines))
