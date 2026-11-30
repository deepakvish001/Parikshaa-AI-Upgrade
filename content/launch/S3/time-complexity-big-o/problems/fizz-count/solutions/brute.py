import sys

# Plainly correct without the inclusion-exclusion formula: the marked numbers repeat every 15.
# Each full block of 15 numbers has exactly 7 marked (3, 5, 6, 9, 10, 12, 15), and the leftover
# part, at most 14 numbers, is checked one by one.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for q in range(t):
    n = int(data[1 + q])
    blocks, rest = divmod(n, 15)
    count = 7 * blocks
    for x in range(1, rest + 1):
        if x % 3 == 0 or x % 5 == 0:
            count += 1
    lines.append(str(count))
print("\n".join(lines))
