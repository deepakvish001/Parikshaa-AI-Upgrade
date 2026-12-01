import sys

# Plainly correct, without binary search: fill the bandh like water from the bottom.
# Sort the heights. Keep the level of the c lowest sections (all raised to the same level).
# Raising them to the next section's height costs c * (gap); if the bags run out first,
# spread what is left evenly over the c sections.
data = sys.stdin.read().split()
n, B = int(data[0]), int(data[1])
h = sorted(int(x) for x in data[2:2 + n])
level = h[0]
left = B
c = 1
while True:
    while c < n and h[c] <= level:
        c += 1
    target = h[c] if c < n else None
    if target is None or c * (target - level) > left:
        level += left // c
        break
    left -= c * (target - level)
    level = target
print(level)
