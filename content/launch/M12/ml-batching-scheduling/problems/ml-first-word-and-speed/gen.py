import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    k = m if kind == "full" else rng.randint(1, m)
    top = 5000000 if kind in ("full", "far") else 200
    arrival = [rng.randint(0, top) for _ in range(a)]
    if kind == "late":
        arrival = [rng.randint(top // 2, top) for _ in range(a)]
        arrival[rng.randrange(a)] = 0
    few = rng.sample(range(a), max(1, a // 2)) if kind == "silent" else list(range(a))
    who = [rng.choice(few) for _ in range(k)]
    near = 3 if kind == "same" else top
    when = [arrival[i] + rng.randint(1, near) for i in who]
    if kind == "tidy":
        pairs = sorted(zip(when, who))
        when, who = [p[0] for p in pairs], [p[1] for p in pairs]
    out += ["%d %d" % (a, k), " ".join(map(str, arrival)), " ".join(map(str, who)), " ".join(map(str, when))]
print("\n".join(out))
