import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
t = rng.randint(1, 8) if kind == "shorttime" else (12 if n <= 100 else 10**9)
if kind in ("big", "bigtime"):
    t = 10**9
s = 1
if kind == "many":
    s = max(1, n // 2)
elif kind == "all":
    s = n
elif n > 3 and kind in ("random", "shorttime", "big", "nested"):
    s = rng.randint(1, 3)
gates = rng.sample(range(1, n + 1), s)
if n < 2:
    m = 0
label = list(range(1, n + 1))
rng.shuffle(label)
links = []
def span():
    l = rng.randint(1, t)
    r = rng.randint(l, t)
    return l, r
for i in range(m):
    l, r = span()
    u, v = rng.sample(range(1, n + 1), 2)
    if kind in ("chain", "chainlong", "bigtime"):
        u = i % (n - 1) + 1
        v = u + 1
        u, v = label[u - 1], label[v - 1]
        if kind != "chain":
            l = rng.randint(1, max(1, t // 10))
            r = t - rng.randint(0, t // 10)
    elif kind in ("star", "starshort"):
        u = 1 + i % (n - 1) + 1
        v = 1
        if kind == "starshort":
            r = l
        gates = [2]
        s = 1
    elif kind == "nested":
        a = min(i + 1, t // 2)
        l, r = a, max(a, t - a + 1)
    elif kind == "points":
        r = l
    elif kind == "whole":
        l, r = 1, t
    elif kind == "late":
        l = rng.randint(1, t // 2 + 1) if i < m - s * 2 else rng.randint(t // 2 + 1, t)
        r = rng.randint(l, t)
        if i >= m - s * 2:
            u = gates[i % s]
            v = rng.choice([x for x in (rng.randint(1, n), u % n + 1) if x != u])
    elif kind == "stretch":
        l = i % (t // 2 or 1) + 1
        r = min(t, l + t // 3)
    links.append((u, v, l, r))
print(n, len(links), len(gates), t)
print(*gates)
for row in links:
    print(*row)
