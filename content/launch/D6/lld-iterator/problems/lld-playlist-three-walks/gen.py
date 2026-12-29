import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["raag", "sitar", "tabla", "rimjhim", "sur", "taal", "dhun", "ghazal"]
rows, songs = [], 0
while len(rows) < q - 1:
    x = rng.random()
    if songs < 300 and x < (0.4 if kind != "large" else 0.5):
        rows.append(f"add {rng.choice(pool)}{rng.choice(['', '-1', '_2'])} {rng.randint(1, 8)}")
        songs += 1
        continue
    pick = {"filter": ["long", "letter"], "turn": ["backward", "forward"]}.get(kind, ["forward", "backward", "long", "letter"])
    k = rng.choice(pick)
    if k == "long":
        k += f" {rng.randint(1, 10)}"
    elif k == "letter":
        k += " " + rng.choice("rstdgz")
    whole = rng.random() < (0.03 if kind == "large" else 0.55)
    rows.append(f"walk {k}" if whole else f"take {rng.randint(1, 20 if kind == 'large' else 6)} {k}")
rows.append("walk forward")
print(q)
print("\n".join(rows))
