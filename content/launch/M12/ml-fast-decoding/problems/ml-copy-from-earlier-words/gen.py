import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        p = size // 3
        g = size - p
    elif kind == "new":
        p = size // 2
        g = size - p
    else:
        p, g = rng.randint(1, size), rng.randint(1, size)
    top = {"two": 1, "few": 3, "mix": rng.choice([1, 2, 4, 8]), "full": 400, "new": 50000, "loop": 6}[kind]
    if kind == "new":
        s = list(range(50001))
        rng.shuffle(s)
        s = s[:p + g]
    elif kind == "loop":
        base = [rng.randint(0, top) for _ in range(rng.randint(1, 7))]
        s = [base[i % len(base)] if rng.random() < 0.9 else rng.randint(0, top) for i in range(p + g)]
    else:
        s = []
        while len(s) < p + g:
            if len(s) > 3 and rng.random() < 0.3:
                i = rng.randrange(len(s))
                s += s[i:i + rng.randint(2, 12)]
            else:
                s.append(rng.randint(0, top))
        s = s[:p + g]
    big = kind in ("full", "new")
    most = 6 if kind == "new" else rng.randint(1, 5)
    k = rng.randint(4, 20) if big else rng.randint(1, 6)
    out += ["%d %d %d %d" % (p, g, most, k), " ".join(map(str, s[:p])), " ".join(map(str, s[p:]))]
print("\n".join(out))
