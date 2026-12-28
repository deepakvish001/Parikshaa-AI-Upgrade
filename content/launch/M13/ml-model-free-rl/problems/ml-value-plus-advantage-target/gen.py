import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, A_, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def num():
    if kind == "tie":
        return str(rng.randint(-1, 1))
    top = 100 if kind == "far" else 5
    return "%g" % round(rng.uniform(-top, top), 2)


for _ in range(t):
    full = kind == "full"
    b, a = (B, A_) if full else (rng.randint(1, B), rng.randint(1, A_))
    out += ["%d %d" % (b, a), "%g %g" % (rng.choice([0, 0.5, 0.9, 0.99, 1]) if not full else 0.99, rng.choice([0.1, 0.5, 1, 2, 10]))]
    for _ in range(b):
        free = {"open": 1.0, "tight": 0.15}.get(kind, 0.6)
        can = [1 if rng.random() < free else 0 for _ in range(a)]
        act = rng.randrange(a)
        can[act] = 1
        flag = {"clock": 2, "over": 1}.get(kind, rng.choice([0, 0, 1, 2]))
        nxt = [1 if rng.random() < free else 0 for _ in range(a)]
        if flag != 1:
            nxt[rng.randrange(a)] = 1
        elif rng.random() < 0.6:
            nxt = [0] * a
        r = rng.randint(-100, 100) if kind == "far" else rng.randint(-3, 3)
        out.append(" ".join([num() for _ in range(a + 1)] + [str(x) for x in can] + [str(act), str(r), str(flag)] + [num() for _ in range(2 * a + 2)] + [str(x) for x in nxt]))
print("\n".join(out))
