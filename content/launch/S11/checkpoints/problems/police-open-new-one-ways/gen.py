import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n, m = A[1], A[2], A[3]
names = perm(n)
out = []
if kind == "random":
    out = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind in ("cycles", "trails"):
    at = 0
    while at < n and len(out) < m:
        size = rng.randint(1, max(1, n // rng.choice([2, 4, 8])))
        part = names[at:at + size]
        at += len(part)
        if rng.random() < 0.25:
            continue
        links = [(part[i], part[(i + 1) % len(part)]) for i in range(len(part))]
        if kind == "trails" and rng.random() < 0.5:
            links.pop()
        if kind == "trails" and rng.random() < 0.5:
            links.append((rng.choice(part), rng.choice(part)))
        out += links[: m - len(out)]
elif kind == "star":
    out = [(names[0], names[i % (n - 1) + 1]) if rng.random() < 0.9 else (names[i % (n - 1) + 1], names[0]) for i in range(m)]
elif kind == "pairs":
    out = [(names[2 * i % n], names[(2 * i + 1) % n]) for i in range(min(m, n // 2))]
elif kind == "loops":
    out = [(names[i % n], names[i % n]) for i in range(m)]
elif kind == "path":
    out = [(i, i + 1) for i in range(1, min(n - 1, m) + 1)]
    out.reverse()
elif kind == "ring":
    out = [(i, i % n + 1) for i in range(1, min(n, m) + 1)]
    out.reverse()
if not out:
    out = [(names[0], names[0])]
if kind not in ("path", "ring"):
    rng.shuffle(out)
print(n, len(out))
for u, v in out:
    print(u, v)
