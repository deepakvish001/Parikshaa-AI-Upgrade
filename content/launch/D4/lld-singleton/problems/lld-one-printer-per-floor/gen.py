import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = {"mix": 8, "few": 5, "share": 12, "large": 40}[kind]
low = 0 if kind in ("mix", "large") else 1
papers = ["bill", "notes", "map", "form", "leave"]
rows = []
while len(rows) < q - 2:
    x = rng.random()
    f = rng.randint(low, top)
    if rng.random() < 0.05:
        f = rng.choice([0, 30, 31])
    g = rng.randint(low, top)
    if x < 0.3:
        rows.append(f"add {f} {rng.choice(papers)}{rng.randint(1, 99)}")
    elif x < 0.42:
        rows.append(f"next {f}")
    elif x < 0.52:
        rows.append(f"waiting {f}")
    elif x < 0.6:
        rows.append(f"home {f}")
    elif x < 0.67:
        rows.append(f"same {f} {g}")
    elif x < 0.84:
        rows.append(f"share {f} {g}")
    elif x < 0.93:
        rows.append("floors")
    else:
        rows.append("made")
if kind == "share":
    rows = [r for i in range(1, 7) for r in (f"share {i} {i + 6}", f"add {i} bill{i}", f"waiting {i + 6}")] + rows
    rows = rows[: q - 2]
rows += ["floors", "made"]
print(q)
print("\n".join(rows))
