import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
fair = ["is", "my", "refund", "covered", "the", "claim", "doses", "for", "plan", "2nd", "ward", "Ren\u00e9e", "overdose"]
few = ["dose", "vaccine", "chart", "fund", "take", "half", "stop"]
print(t)
for _ in range(t):
    pool = few if kind != "wide" else few + ["tablet", "mutual", "gold", "other", "insurer", "better", "than"]
    if kind == "tight":
        pool = few[:3]
    seen, blocked, allowed = set(), {}, []
    def phrase(top):
        for _ in range(20):
            p = " ".join(rng.choice(pool) for _ in range(rng.randint(1, top)))
            if p not in seen:
                seen.add(p)
                return p
        return None
    for name in rng.sample(["medicine", "money", "rivals", "politics", "legal", "jobs"], rng.randint(0 if rng.random() < 0.1 else 1, 4 if kind != "wide" else 6)):
        ps = [p for p in (phrase(3 if kind != "wide" else 4) for _ in range(rng.randint(1, 3 if kind != "wide" else 10))) if p]
        if ps:
            blocked[name] = ps
    for _ in range(rng.randint(0, 4 if kind != "wide" else 20)):
        p = phrase(4 if kind != "wide" else 6)
        if p:
            allowed.append(p)
    out = ""
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        if r < 0.25 and seen:
            w = rng.choice(sorted(seen))
        elif r < (0.85 if kind != "fair" else 0.45):
            w = rng.choice(pool)
        else:
            w = rng.choice(fair)
        w = rng.choice([w, w, w.upper(), w.title()])
        out += w + rng.choice([" ", " ", " ", "  ", "? ", ", ", "-", "\n"])
    print(json.dumps({"message": out[:600], "blocked": blocked, "allowed": allowed}).replace("  ", " \\u0020").replace("  ", " \\u0020"))
