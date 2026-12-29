import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cells = ["a1", "b1", "c1", "d1", "e1", "f1"]
if kind == "large":
    cells = [c + d for c in "abcde" for d in "1234"]
top = 1000 if kind == "large" else 4
rank = {c: i for i, c in enumerate(rng.sample(cells, len(cells)))}
rows = [f"watch {c} {rng.choice(cells)}" for c in cells]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.3 if kind != "links" else x < 0.5:
        c = rng.choice(cells)
        lower = [d for d in cells if rank[d] < rank[c]]
        pool = lower if lower and rng.random() < 0.8 else cells
        names = rng.sample(pool, rng.randint(1, min(5 if kind == "large" else 3, len(pool))))
        rows.append(f"formula {c} {rng.choice(['sum', 'sum', 'max', 'min'])} {len(names)} " + " ".join(names))
    elif x < 0.85:
        low = sorted(cells, key=rank.get)[: len(cells) // 2]
        rows.append(f"set {rng.choice(low if rng.random() < 0.85 else cells)} {rng.randint(0, top)}")
    elif x < 0.93:
        rows.append(f"value {rng.choice(cells)}")
    elif rng.random() < 0.1:
        rows.append(f"watch {rng.choice(cells)} {rng.choice(cells)}")
rows = rows[:q - 1] + ["value " + cells[-1]]
print(q)
print("\n".join(rows))
