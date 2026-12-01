import sys

# Plainly correct for small n: search every state. A state is which cards were played face up and which
# face down (each card at most once, in any order). The energy and the points follow from that.
# Only for n up to about 10 (3^n states).
data = sys.stdin.read().split()
n, power = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
seen = set()
stack = [(0, 0)]
best = 0
while stack:
    up, down = stack.pop()
    if (up, down) in seen:
        continue
    seen.add((up, down))
    energy = power
    points = 0
    for i in range(n):
        if up >> i & 1:
            energy -= a[i]
            points += 1
        if down >> i & 1:
            energy += a[i]
            points -= 1
    best = max(best, points)
    for i in range(n):
        bit = 1 << i
        if (up | down) & bit:
            continue
        if energy >= a[i]:
            stack.append((up | bit, down))
        if points >= 1:
            stack.append((up, down | bit))
print(best)
