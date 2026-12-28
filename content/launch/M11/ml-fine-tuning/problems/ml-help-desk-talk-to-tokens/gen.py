import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    turns = m if kind in ("full", "same") else rng.randint(0, m)
    first = rng.random() < 0.5
    size = rng.randint(1, min(50, k + 1))
    out.append("%d %d" % (turns, 1 if kind == "same" else rng.randint(0, 1)))
    out.append(" ".join(map(str, [size] + [rng.randint(10, 50000) for _ in range(size)])))
    role = "customer"
    for i in range(turns):
        if i == 0 and first:
            name = "system"
        else:
            if kind == "turnwise":
                role = "agent" if role == "customer" else "customer"
            elif kind == "same":
                role = "agent"
            else:
                role = rng.choice(["customer", "agent"])
            name = role
        size = k if kind == "full" else rng.randint(0, k)
        if kind == "bare" and rng.random() < 0.6:
            size = 0
        out.append(" ".join([name, str(size)] + [str(rng.randint(10, 50000)) for _ in range(size)]))
print("\n".join(out))
