import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
cols = ["todo", "doing", "review", "done"]
words = ["fix", "gate", "paint", "hall", "fixed", "order", "lamp"]
big = kind == "large"
rows = [f"column {c} {rng.randint(200, 1000) if big else rng.randint(1, 4)}" for c in cols]
rows += ["word a fix", "in b todo", "longer c 2", "both d a b"]
kept = ["a", "b", "c", "d"]
made = 0
while len(rows) < q - 1:
    x = rng.random()
    c = rng.choice(cols + (["attic"] if rng.random() < 0.2 else []))
    t = f"t{rng.randint(1, max(1, made) + (rng.random() < 0.1))}"
    if x < 0.27:
        if rng.random() < 0.9:
            made += 1
            t = f"t{made}"
        k = rng.randint(1, 5)
        rows.append(f"add {t} {c} {k} {' '.join(rng.choice(words) for _ in range(k))}")
    elif x < 0.52:
        rows.append(f"move {t} {c}")
    elif x < 0.62:
        rows.append(f"tasks {c}")
    elif x < 0.72:
        rows.append(f"history {t}")
    elif x < 0.77:
        rows.append(f"limit {c} {rng.randint(1, 1000 if big else 5)}")
    elif x < 0.86:
        f = rng.choice(["a", "b", "c", "d", "e", "f"])
        how = rng.choice(["word", "in", "longer", "both"]) if kind != "own" else rng.choice(["longer", "both"])
        g, h = rng.choice(kept), rng.choice(kept)
        if how == "both" and len(rows) > 400:
            how = "longer"
        rows.append(f"{how} {f} " + {"word": rng.choice(words), "in": c, "longer": str(rng.randint(0, 5)), "both": f"{g} {h}"}[how])
        if f not in kept:
            kept.append(f)
    else:
        rows.append(f"search {rng.choice(kept)}")
rows.append("search c")
print(len(rows))
print("\n".join(rows))
