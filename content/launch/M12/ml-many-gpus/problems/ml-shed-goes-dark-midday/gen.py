import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, G, S, last, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    dim = d if full else rng.randint(1, d)
    g = G if full else rng.randint(1, G)
    sheds = S if full else rng.randint(1, S)
    end = last
    chance = {"calm": 0.05, "full": 0.2}.get(kind, 0.35)
    here, events = set(), []
    for step in range(1, end + 1):
        for s in range(sheds):
            if s not in here and (rng.random() < chance or (step == 1 and kind != "late")):
                here.add(s)
                events.append((step, s, 1))
            if s in here and rng.random() < chance:
                here.discard(s)
                events.append((step, s, 0))
        if kind == "black" and step % 3 == 0:
            for s in sorted(here):
                here.discard(s)
                events.append((step, s, 0))
        if len(events) > 2800:
            end = step
            break
    if not here:
        events.append((end + 1, rng.randrange(sheds), 1))
    rng.shuffle(events)
    out.append("%d %d %d %d %d %s" % (m, dim, g, sheds, len(events), rng.choice([0.05, 0.1, 0.3])))
    true = [rng.uniform(-20, 20) for _ in range(dim)]
    for _ in range(m):
        x = [rng.randint(-1000, 1000) / 1000 for _ in range(dim)]
        out.append(" ".join(["%.3f" % v for v in x] + ["%.2f" % max(-100, min(100, sum(a * b for a, b in zip(x, true)) + rng.gauss(5, 1)))]))
    out += ["%d %d %d" % e for e in events]
print("\n".join(out))
