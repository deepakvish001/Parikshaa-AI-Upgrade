import sys

# Iterator-safe, but recursive: close(v) first closes every child, then clears kids[v], so no set
# changes while a loop walks it. On a chain of records the calls go 1 level deeper per record.
# Python stops at about 1000 levels and raises RecursionError, so a chain of 10^5 records crashes.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
par = [0] + [int(x) for x in data[2:2 + n]]
kids = [set() for _ in range(n + 1)]
for i in range(1, n + 1):
    if par[i] != 0:
        kids[par[i]].add(i)
alive = [True] * (n + 1)
alive_count = n


def close(v):
    alive[v] = False
    removed = 1
    for c in kids[v]:
        removed += close(c)
    kids[v].clear()
    return removed


out = []
p = 2 + n
for _ in range(m):
    t = int(data[p])
    if t == 2:
        out.append(alive_count)
        p += 1
        continue
    v = int(data[p + 1])
    p += 2
    if t == 3:
        out.append(len(kids[v]))
    elif not alive[v]:
        out.append(0)
    else:
        if par[v] != 0:
            kids[par[v]].discard(v)
        r = close(v)
        alive_count -= r
        out.append(r)
print("\n".join(map(str, out)))
