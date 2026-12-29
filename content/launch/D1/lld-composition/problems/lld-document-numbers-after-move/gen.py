import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
secs = ["intro", "plan", "cost", "team", "risk", "end"][: 4 if kind == "small" else 6]
paras = ["a1", "a2", "a3", "a4"][: 3 if kind == "small" else 4]
if kind == "large":
    secs += [f"s{i}" for i in range(30)]
    paras += [f"b{i}" for i in range(30)]
docs = ["main", "note"]
rows = []
for s in secs[:3]:
    rows.append(f"section {s} {rng.choice(['-', secs[0]]) if s != secs[0] else '-'}")
while len(rows) < q - 1:
    x = rng.random()
    s, p = rng.choice(secs), rng.choice(paras)
    under = rng.choice(secs + ["-"] * 2)
    if x < 0.2:
        rows.append(f"section {s} {under}")
    elif x < 0.36:
        rows.append(f"para {p} {under}")
    elif x < 0.6:
        rows.append(f"move {rng.choice([s, s, p])} {under} {rng.choice([1, 1, 2, 2, 3, 4])}")
    elif x < 0.67:
        rows.append(f"remove {rng.choice([s, p, p])}")
    elif x < 0.8:
        rows.append(f"number {rng.choice([s, p])}")
    elif x < 0.83 and kind != "large":
        rows.append(f"open {rng.choice(docs)}")
    else:
        rows.append("outline")
rows = rows[: q - 1] + ["outline"]
print(q)
print("\n".join(rows))
