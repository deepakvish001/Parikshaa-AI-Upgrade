import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def pick(count, top):
    return rng.sample(range(top + 1), count)
def build(flat, stand, top):
    ys = pick(len(flat) + 2 * len(stand), top)
    return ys
cuts = []
if kind in ("small", "dense", "long", "short", "huge"):
    h = n // 2 if kind != "small" else rng.randint(0, n)
    v = n - h
    top = max(3 * n + 3, 20) if kind != "huge" else 100000
    ys = pick(h + 2 * v, top)
    xs = pick(2 * h + v, top)
    for i in range(h):
        a, b = xs[2 * i], xs[2 * i + 1]
        if kind == "long":
            a, b = i, top - i
        cuts.append((min(a, b), ys[i], max(a, b), ys[i]))
    for i in range(v):
        x = xs[2 * h + i]
        a, b = ys[h + 2 * i], ys[h + 2 * i + 1]
        cuts.append((x, min(a, b), x, max(a, b)))
    if kind == "long":
        cuts = []
        mid = 40000
        for i in range(h):
            cuts.append((i, mid + i, 100000 - i, mid + i))
        for i in range(v):
            cuts.append((h + 1 + i, i, h + 1 + i, 100000 - i))
elif kind == "crosses":
    for i in range(n // 2):
        b = 6 * i
        cuts.append((b, b + 1, b + 4, b + 1))
        cuts.append((b + 2, b, b + 2, b + 3))
    if n % 2:
        cuts.append((99990, 99990, 99995, 99990))
elif kind == "comb":
    h = n // 2
    for i in range(h):
        y = 3 * i + 1
        cuts.append((i, y, 50000 + i, y))
    for i in range(n - h):
        x = 20000 + i
        a, b = 3 * (i % h), 3 * min(h - 1, i % h + 2) + 2
        cuts.append((x, 50000 + i, x, 80000 + i) if i % 3 == 0 else (x, a, x, b))
    seen, fixed, free = set(), [], 3 * h + 5
    for c in cuts:
        if c[0] == c[2]:
            a, b = c[1], c[3]
            while a in seen or (a - 1) % 3 == 0 and a < 3 * h:
                a += 1
            seen.add(a)
            b = max(b, a + 1)
            while b in seen or (b - 1) % 3 == 0 and b < 3 * h:
                b += 1
            seen.add(b)
            fixed.append((c[0], a, c[2], b))
        else:
            fixed.append(c)
    cuts = fixed
elif kind == "frames":
    k = n // 4
    for i in range(k):
        o = 8 * i
        cuts += [(o, o + 2, o + 6, o + 2), (o + 1, o + 5, o + 7, o + 5), (o + 2, o, o + 2, o + 6), (o + 4, o + 1, o + 4, o + 7)]
    for i in range(n - 4 * k):
        cuts.append((90000 + 3 * i, 90000 + 3 * i, 90001 + 3 * i, 90000 + 3 * i))
else:
    h = n // 2
    for i in range(h):
        cuts.append((i, 2 * i + 1, 40000 + i, 2 * i + 1))
    for i in range(n - h):
        cuts.append((h + 1 + i, 2 * h + 2 + 2 * i, h + 1 + i, 2 * h + 3 + 2 * i))
    cuts.append((h, 0, h, 2 * h))
    cuts.pop(-2)
rng.shuffle(cuts)
print(len(cuts))
for c in cuts:
    print(*c)
