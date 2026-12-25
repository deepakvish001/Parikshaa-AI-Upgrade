import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, k, kind = A[1], A[2], A[3], A[4]
rules = []
def around(t, i, j, slack):
    typ = rng.randint(1, 3)
    if typ == 1:
        return (1, i, j, t[i - 1] + t[j - 1] + slack)
    if typ == 2:
        return (2, i, j, t[i - 1] + t[j - 1] - slack)
    return (3, i, j, t[i - 1] - t[j - 1] + slack)
if kind == "random":
    for _ in range(m):
        typ = rng.randint(1, 3)
        c = rng.randint(-k, k) if typ == 3 else rng.randint(0, 2 * k)
        rules.append((typ, rng.randint(1, n), rng.randint(1, n), c))
elif kind in ("planted", "tight", "broken", "trap"):
    t = [rng.randint(0, k) for _ in range(n)]
    if kind == "trap":
        t = [rng.choice([k // 2, (k + 1) // 2]) for _ in range(n)]
    for _ in range(m):
        slack = 0 if kind in ("tight", "trap") else rng.randint(0, max(1, k // 4))
        rules.append(around(t, rng.randint(1, n), rng.randint(1, n), slack))
    if kind == "broken" and rules:
        i, j = rng.randint(1, n), rng.randint(1, n)
        s = t[i - 1] + t[j - 1]
        rules[0] = (1, i, j, s)
        rules[-1] = (2, i, j, s + 1)
elif kind in ("odd", "even"):
    s = k if k % 2 == (kind == "odd") else max(1, k - 1)
    ring = n if n % 2 else max(1, n - 1)
    for i in range(1, ring + 1):
        j = i % ring + 1
        rules.append((1, i, j, s))
        rules.append((2, i, j, s))
    rules = rules[:m] if len(rules) > m else rules
elif kind in ("ladder", "overfull"):
    top = min(n, k + (1 if kind == "ladder" else 2))
    for i in range(1, top):
        rules.append((3, i, i + 1, -1))
    for j in range(top + 1, n + 1):
        i = rng.randint(1, top)
        rules.append((1, i, j, k))
        rules.append((2, j, i, k))
    rules = rules[:m]
elif kind == "mirror":
    h = k // 2
    for i in range(1, n):
        rules.append((2, i, i + 1, k))
        rules.append((1, i, i + 1, k))
    rules.append((2, 1, 1, 2 * h + 2))
    rules.append((1, min(2, n), min(2, n), 2 * (k - h - 1) - rng.randint(0, 1)))
    rules = rules[:m]
rng.shuffle(rules)
name = perm(n)
print(n, len(rules), k)
for typ, u, v, c in rules:
    if typ != 3 and rng.random() < 0.5:
        u, v = v, u
    print(typ, name[u - 1], name[v - 1], max(-200, min(200, c)))
