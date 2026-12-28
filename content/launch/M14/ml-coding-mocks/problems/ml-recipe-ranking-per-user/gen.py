import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, people, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    names = [rng.randint(0, 99999) for _ in range(people if full else rng.randint(1, people))]
    levels = 10000 if full or kind == "real" else rng.choice([1, 2, 4])
    base = {p: rng.random() for p in names}
    score, label, person = [], [], []
    for _ in range(m):
        p = rng.choice(names)
        y = 1 if rng.random() < {"rare": 0.1, "most": 0.9}.get(kind, 0.4) else 0
        if kind == "split":
            y = p % 2
        v = 0.6 * base[p] + 0.25 * rng.random() + 0.15 * y
        if kind == "level":
            v = 0.5
        score.append("%.4f" % (round(v * levels) / levels))
        label.append(y)
        person.append(p)
    out += [str(m), " ".join(score), " ".join(map(str, label)), " ".join(map(str, person))]
print("\n".join(out))
