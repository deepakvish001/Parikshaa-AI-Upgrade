import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
L = [f"l{i}" for i in range(30)] if big else ["blue", "gold", "red", "pink", "aqua", "lime"]
S = [f"s{i}" for i in range(60)] if big else ["agra", "bhuj", "cuttack", "delhi", "erode", "fort", "goa", "hampi"]
M = ["main", "north"] if kind in ("maps", "large") else ["main"]
rows, home = [], {}
for m in (M[::-1] if len(M) > 1 else M):
    if len(M) > 1:
        rows.append(f"map {m}")
    ls = L[:]
    rng.shuffle(ls)
    for l in ls:
        for s in rng.sample(S, 3 if big else 2 if kind == "thin" else rng.randint(2, 3)):
            rows.append(f"add {l} {s}")
rows = rows[:q - 5]
while len(rows) < q - 1:
    l, s, x = rng.choice(L), rng.choice(S), rng.random()
    if x < 0.07:
        rows.append(f"add {l} {s}")
    elif x < 0.17:
        rows.append(f"remove {l} {s}")
    elif x < 0.24:
        rows.append(f"ban {l}")
    elif x < 0.32:
        rows.append(f"allow {l}")
    elif x < 0.38 and len(M) > 1:
        rows.append(f"map {rng.choice(M)}")
    elif x < 0.43:
        rows.append(rng.choice([f"stations {l}", f"lines {s}"]))
    elif x < 0.78:
        rows.append(f"route {s} {rng.choice(S)}")
    else:
        rows.append(f"reach {s} {rng.randint(0, 3)}")
rows.append(f"route {S[0]} {S[1]}")
print(q)
print("\n".join(rows))
