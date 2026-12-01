import sys

# Plain and slow: keep only an alive flag per record. To close v, mark v and then every record
# whose parent is already closed; parents have smaller ids, so 1 pass in id order is enough.
# Every count is found by looking at all n records.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
par = [0] + [int(x) for x in data[2:2 + n]]
alive = [True] * (n + 1)
p = 2 + n
res = []
for _ in range(m):
    t = int(data[p])
    if t == 2:
        res.append(sum(1 for i in range(1, n + 1) if alive[i]))
        p += 1
        continue
    v = int(data[p + 1])
    p += 2
    if t == 1:
        if not alive[v]:
            res.append(0)
            continue
        alive[v] = False
        removed = 1
        for i in range(1, n + 1):
            if alive[i] and par[i] != 0 and not alive[par[i]]:
                alive[i] = False
                removed += 1
        res.append(removed)
    else:
        res.append(sum(1 for i in range(1, n + 1) if alive[i] and par[i] == v))
print("\n".join(map(str, res)))
