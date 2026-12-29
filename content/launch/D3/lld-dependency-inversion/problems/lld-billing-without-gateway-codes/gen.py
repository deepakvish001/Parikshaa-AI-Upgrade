import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
bills = ["rent", "milk", "fees", "power", "phone", "gas"]
if kind == "large":
    bills = [f"bill-{i}" for i in range(300)]
pool = {
    "swift": ["0", "91", "96", "51", "5", "14", "910", "9"],
    "bank": ["done", "busy", "offline", "no-funds", "blocked", "closed"],
    "cash": ["paid", "later", "refused"],
}
now = "swift"
rows = ["use swift"]
if kind == "own":
    now = "cash"
    rows = ["use cash"]
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.004 if kind == "large" else 0.07):
        now = rng.choice(["swift", "bank", "cash"])
        rows.append("use " + now)
    elif x < 0.35:
        k = rng.randint(1, 5)
        words = pool[now]
        heavy = words[1:3] if now != "cash" else ["later"]
        said = [rng.choice(heavy) if rng.random() < 0.55 else rng.choice(words) for _ in range(k)]
        rows.append(f"next {k} " + " ".join(said))
    elif x < 0.88:
        rows.append(f"charge {rng.choice(bills)} {rng.randint(1, 100000 if kind == 'large' else 90)}")
    else:
        rows.append("collected")
rows.append("collected")
print(q)
print("\n".join(rows))
