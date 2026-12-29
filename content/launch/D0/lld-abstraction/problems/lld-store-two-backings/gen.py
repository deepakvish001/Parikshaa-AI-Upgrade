import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["lang", "theme", "font", "sound", "mode"] if kind != "large" else [f"key-{i}" for i in range(40)]
words = ["none", "on", "off", "dark", "hindi", "12", "true"]
rows = []
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.26:
        rows.append(f"put {rng.choice(keys)} {rng.choice(words)}")
    elif x < 0.5:
        rows.append(f"get {rng.choice(keys)} {rng.choice(words)}")
    elif x < 0.72:
        rows.append(f"remove {rng.choice(keys)}")
    elif x < 0.82:
        rows.append("keys")
    elif x < (0.92 if kind == "open" else 0.86):
        rows.append("open")
    else:
        rows.append("file")
rows += ["keys", "file"]
print(q)
print("\n".join(rows))
