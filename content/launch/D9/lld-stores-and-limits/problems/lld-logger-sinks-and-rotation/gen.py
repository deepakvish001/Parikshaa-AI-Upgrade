import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
levels = ["debug", "info", "warn", "error"]
words = ["low", "stock", "gate", "open", "bus", "late", "fee", "paid", "ok", "power-cut", "x", "room_12"]
names = ["shop", "bank", "bus"][:rng.randint(1, 3)]
rows = []
for name in names:
    limit = rng.randint(200, 500) if kind == "large" else rng.randint(5, 45)
    rows.append(f"file {name} {limit} {rng.randint(0, 3)}")
attached = 0
top = min(8, max(3, q // 10))
while len(rows) < q - 1:
    x = rng.random()
    if attached < top and (attached < 2 or x < 0.12):
        target = rng.choice(names + (["console"] if kind != "large" else []))
        look = rng.choice(["plain", "short", "count", "count"] if kind == "count" else ["plain", "short", "count"])
        rows.append(f"attach {rng.choice('ab')} {target} {look} {rng.choice(levels)}")
        attached += 1
    elif x < (0.94 if kind == "large" else 0.8):
        text = " ".join(rng.choice(words) for _ in range(rng.randint(1, 4)))
        rows.append(f"log {rng.choice('aab')} {rng.choice(levels)} {text}")
    else:
        rows.append(f"files {rng.choice(names)}")
rows.append(f"files {names[0]}")
print(q)
print("\n".join(rows))
