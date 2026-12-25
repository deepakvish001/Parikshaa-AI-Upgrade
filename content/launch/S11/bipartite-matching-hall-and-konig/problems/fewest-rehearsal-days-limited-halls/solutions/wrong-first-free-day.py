import sys
d = list(map(int, sys.stdin.read().split()))
a, b, e, k = d[:4]
busy = set()
load = {}
plan = []
for x, y in zip(d[4::2], d[5::2]):
    c = 1
    while (x, c) in busy or (a + y, c) in busy or load.get(c, 0) >= k:
        c += 1
    busy.add((x, c))
    busy.add((a + y, c))
    load[c] = load.get(c, 0) + 1
    plan.append(c)
print(max(plan))
print(*plan)
