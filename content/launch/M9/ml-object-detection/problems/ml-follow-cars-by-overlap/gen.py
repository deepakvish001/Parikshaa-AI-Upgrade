import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, f, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    ff = f if full else rng.randint(2, f)
    line = rng.choice([0.05, 0.2, 0.25, 0.3, 0.5]) if not full else 0.3
    age = rng.choice([0, 1, 1, 2, 3]) if not full else 5
    need_hits = rng.choice([1, 1, 2, 3]) if not full else 3
    if kind == "blink":
        age, need_hits = rng.randint(1, 3), rng.randint(1, 3)
    out.append("%d %g %d %d" % (ff, line, age, need_hits))
    span = 1900 if full else 14
    cars = []
    for _ in range(int(A[4])):
        w, h = (rng.randint(60, 200), rng.randint(60, 200)) if full else (rng.randint(2, 5), rng.randint(1, 3))
        step = 25 if full else 1
        cars.append([rng.randint(0, span - w), rng.randint(0, 1700 if full else 3), w, h, rng.randint(-step, step), rng.randint(-1, 1) if full else 0])
    for _ in range(ff):
        seen = []
        for c in cars:
            c[0] = min(max(c[0] + c[4], 0), span - c[2])
            c[1] = min(max(c[1] + c[5], 0), 1700)
            if rng.random() < (0.45 if kind == "blink" else 0.12):
                continue
            seen.append((c[0], c[1], c[0] + c[2], c[1] + c[3]))
        if kind == "crowd":
            seen += [(x, 0, x + 4, 2) for x in rng.sample(range(8), 3)]
        rng.shuffle(seen)
        out.append(str(len(seen)))
        out += ["%d %d %d %d" % b for b in seen]
print("\n".join(out))
