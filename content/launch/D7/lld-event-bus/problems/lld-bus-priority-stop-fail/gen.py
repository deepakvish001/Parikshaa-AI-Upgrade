import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["tea", "bus", "rain"]
rows, made = ["log base 5"], 1
top = 3 if kind == "ties" else 9
while len(rows) < q - 2:
    x = rng.random()
    p = rng.randint(1, top)
    if x < 0.02:
        rows.append("new")
        made = 1
    elif x < 0.1:
        rows.append(f"log l{len(rows)} {p}")
    elif x < 0.17:
        rows.append(f"stop s{len(rows)} {min(p, 4)} {rng.choice(words)}")
    elif x < (0.4 if kind == "fail" else 0.25):
        rows.append(f"break b{len(rows)} {p} {rng.choice(words)}")
    elif x < 0.45 and rng.random() < 0.3:
        rows.append(f"again {p}")
    elif x < 0.55:
        rows.append(f"cancel {rng.randint(1, min(1000, made + 1))}")
        continue
    elif x < 0.67:
        rows.append("failures")
        continue
    else:
        rows.append(f"emit {rng.choice(words)}")
        continue
    made += 1
rows += ["emit tea", "failures"]
print(q)
print("\n".join(rows))
