import sys

# Plainly correct, from the definitions and not from the running greedy:
# a ramp slab i can never be lower than the highest slab before it, so its height
# is max(a[0..i]); a stair slab i must be at least a[j] + (i - j) for every j <= i,
# because each of the i - j steps after slab j climbs at least 1. Both are
# computed from scratch for every i: O(n^2), only for small tests.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    cost_flat = 0
    cost_step = 0
    for i in range(n):
        need_flat = max(a[j] for j in range(i + 1))
        need_step = max(a[j] + (i - j) for j in range(i + 1))
        cost_flat += need_flat - a[i]
        cost_step += need_step - a[i]
    lines.append(f"{cost_flat} {cost_step}")
print("\n".join(lines))
