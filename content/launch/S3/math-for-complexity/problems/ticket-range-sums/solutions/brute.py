import sys

# Plainly correct: add every number from l to r. Python integers never overflow.
# Slow for wide strips, so it is only held to the narrow tests.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    total = 0
    for x in range(l, r + 1):
        total += x
    lines.append(str(total))
print("\n".join(lines))
