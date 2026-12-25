import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind, order = A[1], A[2], A[3], A[4]
seen, links = set(), []


def add(u, v):
    if 1 <= u < v <= n and (u, v) not in seen:
        seen.add((u, v))
        links.append((u, v))


# stations are first numbered along the direction of travel
for v in range(2, n + 1):
    if kind in ("line", "near"):
        add(v - 1, v)
    elif kind == "star":
        add(1, v)
    elif kind == "deep":
        add(rng.randint(max(1, v - 3), v - 1), v)
    elif kind == "broom":
        add(v - 1 if v <= n // 2 else rng.randint(max(1, n // 2 - 50), n // 2), v)
    elif kind == "gems":  # 1 -> 2, 3 -> 4 -> 5, 6 -> 7: every third station is forced
        k = (v - 2) // 3 * 3 + 1
        if v % 3 == 1:
            add(v - 1, v)
            add(v - 2, v)
        else:
            add(k, v)
    else:
        add(rng.randint(1, v - 1), v)
tries = 0
while len(links) < m and tries < 20 * m:
    tries += 1
    u = rng.randint(1, n - 1)
    if kind == "broom":
        u = rng.randint(1, 60)
        add(u, rng.randint(n // 2 + 1, n))
    else:
        add(u, rng.randint(u + 1, n if kind in ("any", "star") else min(n, u + 4)))
name = list(range(n + 1))
if order == "mixed":
    name = [0, 1] + [x + 1 for x in perm(n - 1)]
rng.shuffle(links)
print(n, len(links))
for u, v in links:
    print(name[u], name[v])
