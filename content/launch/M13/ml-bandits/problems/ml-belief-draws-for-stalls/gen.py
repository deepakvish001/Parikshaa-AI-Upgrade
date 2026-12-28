import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, cases, k, T, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(cases)]
for _ in range(cases):
    s, r = (k, T) if kind in ("full", "wide") else (rng.randint(1, k), rng.randint(1, T))
    top = {"full": 1, "wide": 1, "prior": 12, "sure": 50}.get(kind, 3)
    a = [rng.randint(1, top) for _ in range(s)]
    b = [rng.randint(1, top) for _ in range(s)]
    if kind == "sure":
        a = [rng.choice([1, 50]) for _ in range(s)]
        b = [51 - x for x in a]
    chance = [rng.random() for _ in range(s)]
    if kind == "win":
        chance = [1.0] * s
    if kind == "lose":
        chance = [0.0] * s
    out += ["%d %d" % (s, r), " ".join(map(str, a)), " ".join(map(str, b))]
    for _ in range(r):
        out.append(" ".join("1" if rng.random() < p else "0" for p in chance))
    need = (sum(a) + sum(b) - s) * r + r * (r - 1) // 2
    if kind == "tie":
        out.append(" ".join(rng.choice(["0.2", "0.5", "0.8"]) for _ in range(need)))
    else:
        out.append(" ".join("%.4f" % (rng.randint(1, 9999) / 10000) for _ in range(need)))
print("\n".join(out))
