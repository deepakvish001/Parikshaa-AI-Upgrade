import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
beams = []
if kind == "lattice":
    half = n // 2
    top = 10**6
    step = top // max(1, half)
    for i in range(half):
        beams.append((0, i * step + 1, top, i * step + 1))
    for i in range(n - half):
        beams.append((i * step, 0, i * step, top))
elif kind == "frames":
    k = n // 4
    step = 4 if n < 50 else (10**6 // 2 - 1) // max(1, k)
    for i in range(k):
        lo = i * step
        hi = 2 * k * step - i * step
        beams += [(lo, lo, hi, lo), (lo, hi, hi, hi), (lo, lo, lo, hi), (hi, lo, hi, hi)]
    for i in range(n - 4 * k):
        beams.append((2 * k * step + 2 + 2 * i, 0, 2 * k * step + 2 + 2 * i, 1))
elif kind == "boxes":
    k = n // 4
    side = int(k ** 0.5) + 1
    for i in range(k):
        x, y = (i % side) * 10, (i // side) * 10
        beams += [(x, y, x + 5, y), (x, y + 5, x + 5, y + 5), (x, y, x, y + 5), (x + 5, y, x + 5, y + 5)]
    for i in range(n - 4 * k):
        beams.append((side * 10 + i * 2, 0, side * 10 + i * 2, 3))
elif kind == "ladder":
    posts = 2
    rungs = max(0, n - posts)
    for i in range(min(posts, n)):
        x = i * 100
        beams.append((x, 0, x, 2 * n + 2))
    for i in range(rungs):
        beams.append((0, 2 * i + 1, 100, 2 * i + 1))
elif kind == "comb":
    beams.append((0, 0, 2 * n, 0))
    for i in range(n - 1):
        beams.append((2 * i, 0, 2 * i, rng.randint(1, 1000)))
elif kind == "stairs":
    x = y = 0
    for i in range(n):
        if i % 2 == 0:
            beams.append((x, y, x + 3, y))
            x += 3
        else:
            beams.append((x, y, x, y + 3))
            y += 3
else:
    if kind == "tiny":
        span = 4
    elif kind == "small":
        span = 7
    elif kind == "medium":
        span = 12
    else:
        span = 10**6 if kind == "sparse" else 2000 if kind == "dense" else 60000
    rows, cols = {}, {}
    tries = 0
    reach = span if kind in ("tiny", "small", "medium", "dense") else max(2, span // (3 if kind == "long" else 40))
    while len(beams) < n and tries < 30 * n:
        tries += 1
        flat = rng.random() < 0.5
        line_at = rng.randint(0, span)
        a = rng.randint(0, span - 1)
        b = min(span, a + rng.randint(1, max(1, reach if kind != "dense" else reach // 2)))
        book = rows if flat else cols
        taken = book.setdefault(line_at, [])
        if len(taken) < 8 and all(b < p or q < a for p, q in taken):
            taken.append((a, b))
            beams.append((a, line_at, b, line_at) if flat else (line_at, a, line_at, b))
rng.shuffle(beams)
print(len(beams))
for beam in beams:
    print(*beam)
