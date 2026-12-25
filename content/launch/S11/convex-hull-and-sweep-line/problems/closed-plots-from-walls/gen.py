import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**8
walls = []


def clash(a, b):
    return max(a[0], b[0]) <= min(a[2], b[2]) and max(a[1], b[1]) <= min(a[3], b[3])


if kind in ("small", "long", "boxes"):
    R = 8 if kind != "boxes" else 14
    tries = 0
    while len(walls) < n and tries < 600:
        tries += 1
        if kind == "boxes" and len(walls) + 4 <= n:
            a, b = rng.randint(0, R - 2), rng.randint(0, R - 2)
            c, d = rng.randint(a + 1, R), rng.randint(b + 1, R)
            new = [(a, b, c, b), (a, d, c, d), (a, b, a, d), (c, b, c, d)]
        else:
            flat = rng.random() < 0.5
            line = rng.randint(0, R)
            lo = rng.randint(0, R - 1)
            hi = rng.randint(lo + 1, R if kind == "long" else min(R, lo + 6))
            new = [(lo, line, hi, line) if flat else (line, lo, line, hi)]
        ok = all(not ((s[1] == s[3]) == (t[1] == t[3]) and clash(s, t)) for s in new for t in walls)
        if ok:
            walls += new
    if not walls:
        walls = [(0, 0, 1, 0)]
elif kind in ("grid", "gridcut"):
    h = n // 2
    ys = [-B + i * (2 * B // h) for i in range(h)]
    for i in range(h):
        walls.append((-B, ys[i], B, ys[i]))
        walls.append((ys[i], -B, ys[i], B))
    if kind == "gridcut":
        walls = [w for w in walls if rng.random() < 0.85]
elif kind == "frames":
    for i in range(n // 4):
        r = B - i * 15000
        walls += [(-r, -r, r, -r), (-r, r, r, r), (-r, -r, -r, r), (r, -r, r, r)]
elif kind == "bricks":
    side = int((n // 4) ** 0.5)
    step = B // side
    for i in range(side):
        for j in range(side):
            a, b = i * step, j * step
            c, d = a + step // 2, b + step // 2
            walls += [(a, b, c, b), (a, d, c, d), (a, b, a, d), (c, b, c, d)]
elif kind == "random":
    rows = rng.sample(range(-1000, 1000), 1000)
    while len(walls) < n:
        flat = len(walls) % 2 == 0
        k = len(walls) // 2
        line = rows[k % 1000] * 90000
        part = k // 1000
        lo = -B + part * 20000000 + rng.randrange(5000000)
        hi = lo + rng.randrange(1, 14000000)
        walls.append((lo, line, hi, line) if flat else (line, lo, line, hi))
elif kind == "churn":
    k = n // 3
    for i in range(k):
        y = i * 10
        walls.append((0, y, 10 * k, y) if i % 2 == 0 else (10 * i, y, 10 * i + 5 * k, y))
    for i in range(2 * k):
        x = 1 + 7 * i
        a, b = sorted(rng.sample(range(0, 10 * k), 2))
        if i % 2:
            a, b = 0, 10 * k
        walls.append((x, a, x, b))
rng.shuffle(walls)
print(len(walls))
for a, b, c, d in walls:
    if rng.random() < 0.5:
        a, b, c, d = c, d, a, b
    print(a, b, c, d)
