import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, h, q, ef, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    m = n if full else rng.randint(1, n)
    hh = h if full else rng.randint(1, h)
    qq = q if full else rng.randint(1, q)
    e0 = ef if full else rng.randint(1, ef)
    k0 = max(1, e0 // 2) if full else rng.randint(1, e0)
    d = 4 if full else rng.randint(1, 3)
    side = max(2, int(m ** 0.5 + 0.999))
    gap = 1000 // side if full else (2 if kind == "ties" else 7)
    jig = max(1, gap // 2)
    if kind == "ties":
        jig = 0
    notes = []
    for i in range(m):
        r = [(i % side) * gap + rng.randint(-jig, jig), (i // side) * gap + rng.randint(-jig, jig)]
        r += [rng.randint(-jig, jig) for _ in range(d)]
        notes.append([max(-1000, min(1000, x)) for x in r[:d]])
    names = list(range(m))
    rng.shuffle(names)
    placed = [None] * m
    for i in range(m):
        placed[names[i]] = notes[i]
    floors = []
    for f in range(hh):
        jump = 1 if f == hh - 1 else 2 ** (hh - 1 - f)
        links = set()
        for i in range(m):
            x, y = i % side, i // side
            if x % jump or y % jump:
                continue
            for dx, dy in ((jump, 0), (0, jump), (jump, jump)):
                j = i + dx + dy * side
                if x + dx < side and j < m and rng.random() < (0.97 if full else 0.75 if kind != "broken" else 0.5):
                    links.add((min(names[i], names[j]), max(names[i], names[j])))
        extra = m // 3 if jump == 1 else 0
        for _ in range(extra):
            a, b = rng.randrange(m), rng.randrange(m)
            if a != b:
                links.add((min(a, b), max(a, b)))
        links = sorted(links)
        rng.shuffle(links)
        floors.append(links)
    out.append("%d %d %d %d %d %d %d" % (m, d, hh, qq, k0, e0, names[0]))
    out += [" ".join(map(str, r)) for r in placed]
    out += [" ".join(map(str, [len(l)] + [x for pair in l for x in pair])) for l in floors]
    for _ in range(qq):
        base = rng.choice(notes)
        out.append(" ".join(str(max(-1000, min(1000, x + rng.randint(-gap, gap)))) for x in base))
print("\n".join(out))
