import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n = data[0]
have = [0] + data[1:n + 1]
want = [0] + data[n + 1:2 * n + 1]
rest = data[2 * n + 1:]
fee = {}
adj = [[] for _ in range(n + 1)]
for i in range(0, 3 * n, 3):
    u, v, c = rest[i:i + 3]
    fee[u, v] = fee[v, u] = c
    adj[u].append(v)
    adj[v].append(u)

# the smallest cost: branch roads are forced, the ring has one free shift
gap = [x - y for x, y in zip(have, want)]
deg = [len(x) for x in adj]
line = [v for v in range(1, n + 1) if deg[v] == 1]
least = 0
for v in line:
    deg[v] = 0
    for u in adj[v]:
        if deg[u]:
            if gap[v]:
                least += fee[u, v]
            gap[u] += gap[v]
            deg[u] -= 1
            if deg[u] == 1:
                line.append(u)
v = start = next(v for v in range(1, n + 1) if deg[v])
before, total, whole, same = 0, 0, 0, {}
while True:
    u = next(u for u in adj[v] if deg[u] and u != before)
    total += gap[v]
    whole += fee[u, v]
    same[total] = same.get(total, 0) + fee[u, v]
    before, v = v, u
    if v == start:
        break
least += whole - max(same.values())

try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
k = out[0]
if k < 0 or len(out) != 1 + 3 * k:
    no("the number of trips does not match the lines that follow")
cost = 0
for i in range(k):
    x, y, w = out[1 + 3 * i:4 + 3 * i]
    if (x, y) not in fee:
        no(f"trip {i + 1}: there is no such road")
    if w < 1:
        no(f"trip {i + 1} carries no sets")
    if have[x] < w:
        no(f"trip {i + 1}: club {x} does not have that many sets")
    have[x] -= w
    have[y] += w
    cost += fee[x, y]
if have != want:
    no("some club ends with the wrong number of sets")
if cost > least:
    no(f"the total cost is {cost}, but {least} is possible")
if cost < least:
    no(f"the total cost {cost} is below the proven minimum {least}")
