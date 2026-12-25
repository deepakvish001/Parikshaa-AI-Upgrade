import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
m = data[0]
lines = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(m)]
adj = [[] for _ in range(m + 2)]
for u, v in lines:
    adj[u].append(v)
    adj[v].append(u)
side = {1: 0}
todo = [1]
for v in todo:
    for u in adj[v]:
        if u not in side:
            side[u] = 1 - side[v]
            todo.append(u)
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != m * (m + 1):
    no(f"expected {m * (m + 1)} numbers, got {len(out)}")
if min(out) < 1 or max(out) > m:
    no("a player number is out of range")
met = set()
for day in range(m):
    sheet = [0] + out[day * (m + 1):(day + 1) * (m + 1)]
    if len({(side[s], sheet[s]) for s in range(1, m + 2)}) != m + 1:
        no(f"day {day + 1}: a player sits on two seats")
    for u, v in lines:
        if side[u]:
            u, v = v, u
        if (sheet[u], sheet[v]) in met:
            no(f"day {day + 1}: junior {sheet[u]} and senior {sheet[v]} play a second time")
        met.add((sheet[u], sheet[v]))
