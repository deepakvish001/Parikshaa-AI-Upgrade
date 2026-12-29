import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
T = [f"t{i}" for i in range(8)] if big else ["kites", "bulls", "stars"]
P = [f"p{i}" for i in range(60)] if big else ["arun", "bina", "chetan", "deepa", "eknath"]
S = list(range(2000, 2100)) if big else [2021, 2022, 2023]
F = 1000000 if big else 60
rows = [f"team {t} {rng.randint(2000000, 9000000) if big else rng.randint(60, 150)}" for t in T]
signed = []
while len(rows) < q:
    t, p, s, x = rng.choice(T), rng.choice(P), rng.choice(S), rng.random()
    if signed and rng.random() < 0.6:
        t, p, s = rng.choice(signed[-12:])
    if x < 0.35:
        t, p, s = rng.choice(T), rng.choice(P), rng.choice(S)
        rows.append(f"sign {t} {p} {s} {rng.randint(1, F)}")
        signed.append((t, p, s))
    elif x < 0.43:
        rows.append(f"cancel {t} {p} {s}")
    elif x < (0.68 if kind == "fee" else 0.58):
        rows.append(f"fee {p} {s} {rng.randint(1, 2 * F if not big else F)}")
    else:
        rows.append(rng.choice([f"squad {t} {s}", f"spent {t} {s}", f"career {p}", f"earned {p}"]))
print(q)
print("\n".join(rows))
