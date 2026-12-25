import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q maxpoint maxwidth style, or: seed mode (again|rising|same|ends|past|far)
if isinstance(A[1], str):
    mode, q, ev = A[1], 60000, []
    if mode == "again":  # the same points leak again after they were sealed
        pts = rng.sample(range(10**9), 500)
        while len(ev) < q - 600:
            ev += [("leak", x) for x in rng.choices(pts, k=500)]
            ev.append(("clamp", 0, 10**9))
    elif mode == "rising":  # leaks come in increasing order
        h = 40000
        ev = [("leak", 10 * i) for i in range(h)]
        ev += [("clamp", rng.randrange(10 * h), rng.randrange(25)) for _ in range(q - h)]
    elif mode == "same":  # few points, many repeated reports
        for _ in range(q):
            if rng.random() < 0.15:
                ev.append(("clamp", rng.randrange(60), rng.randrange(8)))
            else:
                ev.append(("leak", rng.randrange(60)))
    elif mode == "ends":  # the far end of the clamp lies on or just before a leak
        base = 0
        while len(ev) < q - 6:
            base += 1000
            w = rng.randint(1, 100)
            ev += [("leak", base), ("leak", base + w), ("leak", base + w + 1),
                   ("clamp", base - rng.randint(0, 5), w), ("clamp", base, rng.choice((0, 1)))]
    elif mode == "past":  # walks that start beyond every open leak
        for _ in range(q // 4):
            x = rng.randint(1, 10**6)
            ev += [("leak", x), ("clamp", x + 1 + rng.randrange(3), 10**6),
                   ("clamp", x, 0), ("clamp", 0, 10**9)]
    else:  # far: points and widths near the largest
        for k in range(q):
            x = 10**9 - rng.randrange(10**6)
            if k % 200 == 199:
                ev.append(("clamp", x - 10**6, 10**9 - rng.randrange(5)))
            else:
                ev.append(("leak", x))
    print(len(ev))
    for row in ev:
        print(*row)
    sys.exit()

q, hi, wmax, style = A[1], A[2], A[3], A[4]
print(q)
for k in range(q):
    if style == 1:
        if k < q // 2:
            print("leak", rng.randrange(hi + 1))
        else:
            print("clamp", rng.randrange(hi + 1), 0)
    elif k == q - 1 or rng.random() < 0.3:
        print("clamp", rng.randrange(hi + 1), rng.randrange(wmax + 1))
    else:
        print("leak", rng.randrange(hi + 1))
