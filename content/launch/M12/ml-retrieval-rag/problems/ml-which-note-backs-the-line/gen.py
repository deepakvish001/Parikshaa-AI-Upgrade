import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, v, m, r, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    v0 = v if full else rng.randint(1, v)
    m0 = m if full or kind == "wide" else rng.randint(1, m)
    r0 = r if full or kind == "wide" else rng.randint(1, r)
    need = rng.choice([50, 60, 75, 80, 90, 100]) if kind != "low" else rng.randint(1, 40)
    if kind == "trap" or full:
        need = rng.choice([80, 90, 100])
    top = {"small": 5, "zeros": 1, "low": 9, "trap": 3, "wide": 30, "full": 1000}[kind]
    weights = [rng.randint(0, top) for _ in range(v0)]
    if kind == "trap":
        weights = [rng.randint(1, top) for _ in range(v0)]
    lines = []
    for _ in range(r0):
        size = 40 if full else rng.randint(1, min(40, v0 + 3))
        lines.append([rng.randrange(v0) for _ in range(size)])
    notes = [set() for _ in range(m0)]
    for s in lines:
        words = sorted(set(s))
        rng.shuffle(words)
        groups = rng.randint(1, m0)
        if full or kind == "wide":
            groups = rng.randint(2, min(m0, 6))
        owners = rng.sample(range(m0), groups)
        for i, w in enumerate(words):
            if rng.random() < 0.95:
                notes[owners[i % groups]].add(w)
            for j in range(m0):
                if rng.random() < (0.3 if kind == "trap" else 0.12):
                    notes[j].add(w)
    out += ["%d %d %d %d" % (v0, m0, r0, need), " ".join(map(str, weights))]
    for s in notes:
        s = sorted(s)
        rng.shuffle(s)
        out.append(" ".join(map(str, [len(s)] + s)))
    for s in lines:
        c = rng.sample(range(m0), rng.randint(0, m0) if not full else rng.randint(3, m0))
        out.append(" ".join(map(str, [len(s)] + s)))
        out.append(" ".join(map(str, [len(c)] + c)))
print("\n".join(out))
