import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    margin = rng.randint(1, 2000) if kind == "full" else rng.choice([1, 50, 100, rng.randint(1, 500)])
    side = [rng.choice([-1, 1]) for _ in range(m)]
    room = []
    for _ in range(m):
        if kind == "edge":
            room.append(margin + rng.choice([-1, 0, 0, 1]))
        elif kind == "sure":
            room.append(margin + rng.randint(0, 500) if rng.random() < 0.85 else rng.randint(-300, margin))
        elif kind == "full":
            room.append(rng.randint(-10000, 10000))
        else:
            room.append(rng.randint(-2 * margin, 3 * margin))
    score = [y * r for y, r in zip(side, room)]
    out.append("%d %g %s" % (m, margin / 100, rng.choice(["plain", "squared"])))
    out.append(" ".join("%g" % (x / 100) for x in score))
    out.append(" ".join(map(str, side)))
print("\n".join(out))
