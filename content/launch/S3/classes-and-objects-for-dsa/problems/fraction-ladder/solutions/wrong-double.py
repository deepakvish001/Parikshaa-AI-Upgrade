import sys

# Bug: compares a / b as floating point numbers. A double keeps about 16 digits, so
# 999999999 / 1000000000 and 999999998 / 999999999 come out as the same double, and the
# tie rule puts the smaller number first even though its value is bigger.
data = sys.stdin.buffer.read().split()
n = int(data[0])
items = []
for k in range(n):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    items.append((a / b, k + 1))
items.sort()
sys.stdout.write(" ".join(str(i) for _, i in items) + "\n")
