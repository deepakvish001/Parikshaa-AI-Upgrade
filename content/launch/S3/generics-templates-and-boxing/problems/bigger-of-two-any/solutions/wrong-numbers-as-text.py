import sys

# Bug: keeps the numbers as text. Text compares character by character,
# so "9" beats "10", and "-10" beats "-1" because it is longer.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    kind, x, y = data[1 + 3 * i: 4 + 3 * i]
    lines.append(x if x >= y else y)
print("\n".join(lines))
