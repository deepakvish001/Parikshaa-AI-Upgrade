import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["bake", "mix", "wash", "sell", "pack", "count", "sweep", "list"][: 8 if kind == "large" else rng.randint(4, 6)]
jobs = {"fails": ["bad", "second", "second", "ok"], "adds": ["adds", "adds", "ok"]}.get(kind, ["ok", "ok", "bad", "second", "adds"])
every = [0, 0, 3] if kind == "chain" else [0, 1, 2, 5]
rows, now = [], 0
while len(rows) < q:
    x = rng.random()
    n = rng.choice(names)
    if x < 0.01 and kind != "large":
        rows.append("new")
        now = 0
    elif x < 0.32 or len(rows) < 3:
        rows.append(f"add {n} {rng.randint(1, 9 if kind == 'large' else 3)} {now + rng.choice([0, 0, 1, 2, 4])} {rng.choice(every)} {rng.choice(jobs)}")
    elif x < (0.68 if kind == "chain" else 0.55):
        rows.append(f"after {n} {rng.choice(names)}")
    elif x < 0.74:
        if rng.random() < 0.15:
            n += "-x"
        rows.append(f"cancel {n}")
    elif x < 0.95:
        now += rng.choice([0, 1, 1, 2, 3, 7])
        rows.append(f"run {now}")
    else:
        rows.append(f"runs {n}")
rows[-1] = f"run {now + 3}"
print(q)
print("\n".join(rows))
