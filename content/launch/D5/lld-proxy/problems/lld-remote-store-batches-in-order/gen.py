import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["shop", "van", "desk"]
keys = ["a", "b", "c", "d"][: 2 if kind == "tight" else 4]
rows = []
for s in names:
    m = rng.randint(1, 5) if kind == "small" else rng.randint(4, 12) if kind != "large" else rng.randint(50, 1000)
    rows.append(f"store {s} {m}")
n = 0
while len(rows) < q - 1:
    x = rng.random()
    s, k = rng.choice(names), rng.choice(keys)
    if x < 0.27:
        rows.append(f"put {s} {k} {rng.randint(1, 9999 if kind == 'large' else 30)}")
    elif x < 0.6:
        rows.append(f"get {s} {k}")
        n += 1
    elif x < (0.62 if kind == "large" else 0.66):
        rows.append(f"flush {s}")
    elif x < 0.74:
        rows.append(f"waiting {s}")
    elif x < 0.79:
        rows.append("trips")
    elif n:
        word = "value" if rng.random() < (0.05 if kind == "large" else 0.4) else "ready"
        rows.append(f"{word} {rng.randint(max(1, n - 6), n)}")
rows.append("trips")
print(q)
print("\n".join(rows))
