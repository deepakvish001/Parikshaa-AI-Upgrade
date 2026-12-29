import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
letters = "abcdefgh" if kind != "large" else "abcdefghijklmnopqrstuvwxyz"
pool = [a + b for a in letters for b in ("", "1", "5", "k")]
rows, on, here = [], [], []
def fresh():
    rows.append(f"open {rng.randint(1, 3 if kind != 'large' else 6)}")
    on.clear()
    here[:] = rng.sample(pool, rng.randint(0, 9) if kind != "large" else 90)
    rows.extend(f"put {x}" for x in here)
fresh()
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.12 or not on:
        w = rng.choice(["w1", "w2", "w3"])
        if w not in on:
            on.append(w)
        rows.append(f"walk {w} {rng.choice([1, 2, 3, 5, 8, 2000, 2000, 2000])}")
    elif x < 0.5:
        rows.append(f"next {rng.choice(on)} {rng.randint(1, 3 if kind != 'large' else 20)}")
    elif x < 0.6:
        rows.append(f"peek {rng.choice(on)}")
    elif x < 0.72:
        rows.append(f"resume {rng.choice(on)}")
    elif x < (0.76 if kind == "calm" else 0.86):
        if here and rng.random() < 0.5:
            item = rng.choice(here)
            here.remove(item)
            rows.append(f"drop {item}")
        else:
            item = rng.choice(pool)
            if item not in here:
                here.append(item)
            rows.append(f"put {item}")
    elif x < 0.985 or kind == "large":
        rows.append("asked")
    else:
        fresh()
rows = rows[:q]
while len(rows) < q:
    rows.append("asked")
print(q)
print("\n".join(rows))
