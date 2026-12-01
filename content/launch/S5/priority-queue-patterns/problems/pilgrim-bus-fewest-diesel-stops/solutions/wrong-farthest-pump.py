import sys

# WRONG: drives to the farthest pump it can reach and fills up there, again and again.
# A big pump early on can be worth more than a small pump far away.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, dist, fuel = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    xs, gs = [], []
    for _ in range(n):
        xs.append(int(data[pos]))
        gs.append(int(data[pos + 1]))
        pos += 2
    reach = fuel
    stops = 0
    i = 0
    ans = None
    while reach < dist:
        best = -1
        while i < n and xs[i] <= reach:
            best = i
            i += 1
        if best == -1:
            ans = -1
            break
        reach += gs[best]
        stops += 1
    out.append(str(stops if ans is None else ans))
print("\n".join(out))
