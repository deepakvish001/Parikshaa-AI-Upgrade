import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, g, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = g if kind == "full" else rng.randint(1, g)
    top = 1000 if kind == "full" else rng.choice([6, 40, 300])
    sa, wa, sb, wb = [], [], [], []
    for w in range(m):
        hard = rng.random()
        if kind == "tie":
            k = rng.randint(1, 5)
            x, y = 4 * rng.randint(1, 9), 4 * rng.randint(1, 9)
            level = rng.choice([1, 3]) if rng.random() < 0.5 else 2
            row = (x, x * level // 4, y, y * level // 4)
        else:
            x = int(top * (hard if kind != "mix" else rng.random()))
            y = int(top * (1 - hard if kind != "mix" else rng.random()))
            if kind == "gaps":
                x, y = (0 if rng.random() < 0.4 else x), (0 if rng.random() < 0.4 else y)
            if kind == "apart":
                x, y = (x + 1, 0) if w % 2 else (0, y + 1)
            good = 0.9 - 0.6 * hard
            row = (x, sum(rng.random() < good + 0.05 for _ in range(x)) if top < 1000 else int(x * good), y, sum(rng.random() < good for _ in range(y)) if top < 1000 else int(y * (good - 0.04)))
        for col, v in zip((sa, wa, sb, wb), row):
            col.append(v)
    for seen, well in ((sa, wa), (sb, wb)):
        if not any(seen):
            k = rng.randrange(m)
            seen[k], well[k] = 3, rng.randint(0, 3)
    out.append(str(m))
    out += [" ".join(map(str, col)) for col in (sa, wa, sb, wb)]
print("\n".join(out))
