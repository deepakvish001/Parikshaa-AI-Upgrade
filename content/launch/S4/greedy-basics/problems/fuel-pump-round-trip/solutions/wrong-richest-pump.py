import sys

# Tempting wrong greedy: start where the pump gives the most spare fuel, g[i] - c[i] (smallest i on a
# tie), then drive the circle once to check it. On 6 1 3 2 4 2 / 2 6 1 3 3 2 pump 1 has the most
# spare fuel (4), but the road after pump 2 empties the tank; only starting at pump 3 works.
data = sys.stdin.buffer.read().split()
n = int(data[0])
g = [int(x) for x in data[1:1 + n]]
c = [int(x) for x in data[1 + n:1 + 2 * n]]
best = 0
for i in range(n):
    if g[i] - c[i] > g[best] - c[best]:
        best = i
tank = 0
ok = True
for k in range(n):
    p = (best + k) % n
    tank += g[p] - c[p]
    if tank < 0:
        ok = False
        break
print(best + 1 if ok else -1)
