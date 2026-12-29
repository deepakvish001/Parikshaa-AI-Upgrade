import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
S = [f"s{i}" for i in range(40)] if big else ["asha", "bilal", "chitra", "dev"]
C = [f"c{i}" for i in range(25)] if big else ["maths", "music", "hindi"]
rows = []
for _ in range(q):
    s, c, x = rng.choice(S), rng.choice(C), rng.random()
    if x < 0.2:
        rows.append(f"enrol {s} {c}")
    elif x < 0.4:
        rows.append(f"admit {c} {s}")
    elif x < 0.5:
        rows.append(f"drop {s} {c}")
    elif x < 0.6:
        rows.append(f"remove {c} {s}")
    elif x < (0.75 if kind == "wipe" else 0.63):
        rows.append(f"empty {s} {c}")
    else:
        rows.append(rng.choice([f"courses {s}", f"students {c}"]))
rows[-1] = f"courses {S[0]}"
print(q)
print("\n".join(rows))
