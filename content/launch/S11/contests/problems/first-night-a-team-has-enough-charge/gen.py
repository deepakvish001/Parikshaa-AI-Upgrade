import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
events = []
if kind == "chain":
    for i in range(1, min(n, m // 2 + 1)):
        events.append((1, i, i + 1))
    while len(events) < m:
        events.append((2, rng.randint(1, n), rng.randint(1, 10000)))
elif kind == "late":
    for i in range(m - min(n - 1, m // 2)):
        events.append((2, rng.randint(1, n), rng.randint(1, 10000)))
    while len(events) < m:
        events.append((1, rng.randint(1, n), rng.randint(1, n)))
elif kind == "alt":
    nxt = 2
    for i in range(m):
        if i % 2 and nxt <= n:
            events.append((1, nxt, rng.randint(1, nxt - 1)))
            nxt += 1
        else:
            events.append((2, rng.randint(1, max(1, nxt - 2)) if i % 4 else 1, rng.randint(9000, 10000)))
elif kind == "pairs":
    for i in range(m):
        if i < m // 3:
            a = rng.randrange(0, max(1, n - 1), 2) + 1
            events.append((1, a, min(n, a + 1)))
        else:
            events.append((2, rng.randint(1, n), rng.randint(1, 10000)))
else:
    top = 3 if kind == "tiny" else 10000
    for i in range(m):
        if rng.random() < 0.45:
            events.append((1, rng.randint(1, n), rng.randint(1, n)))
        else:
            events.append((2, rng.randint(1, n), rng.randint(1, top)))
size = max(1, min(n, 20000 // k))
teams = []
left = 20000
for j in range(k):
    c = min(n, left - (k - 1 - j), rng.randint(1, size) if kind in ("tiny", "any") else size)
    c = max(c, 1)
    left -= c
    teams.append(rng.sample(range(1, n + 1), c))
when = [[] for _ in range(m + 1)]
for j in range(k):
    low = 1 if kind != "alt" else max(1, m - m // 10)
    when[rng.randint(low, m)].append(j)
par = list(range(n + 1))
add = [0] * (n + 1)
cnt = [1] * (n + 1)
need = [1] * k
for t in range(1, m + 1):
    typ, a, b = events[t - 1]
    while par[a] != a:
        a = par[a]
    if typ == 2:
        add[a] += b
    else:
        while par[b] != b:
            b = par[b]
        if a != b:
            if cnt[a] < cnt[b]:
                a, b = b, a
            par[b] = a
            add[b] -= add[a]
            cnt[a] += cnt[b]
    for j in when[t]:
        total = 0
        for s in teams[j]:
            while par[s] != s:
                total += add[s]
                s = par[s]
            total += add[s]
        need[j] = max(1, total + rng.choice([0, 0, 0, 1]))
        if rng.random() < 0.03:
            need[j] = 10**13
print(n, m, k)
for e in events:
    print(*e)
for j in range(k):
    print(need[j], len(teams[j]), *teams[j])
