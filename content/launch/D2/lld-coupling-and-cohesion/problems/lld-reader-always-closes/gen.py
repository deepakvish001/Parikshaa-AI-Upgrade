import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["gate", "meter", "tank", "pump"]
words = ["low", "high", "ok", "hot", "off"]
kinds = {"mix": ["count", "first", "find", "check", "pairs", "state"], "nest": ["pairs", "pairs", "state"], "throw": ["check", "check", "find", "first", "state"]}[kind]
rows = []
for name in names[:3]:
    rows.append(" ".join(["file", name] + [rng.choice(words) for _ in range(rng.randint(0, 6))]))
while len(rows) < q - 1:
    if rng.random() < 0.15:
        rows.append(" ".join(["file", rng.choice(names)] + [rng.choice(words) for _ in range(rng.randint(0, 12 if q > 500 else 6))]))
        continue
    k = rng.choice(kinds)
    name = rng.choice(names)
    if k == "state":
        rows.append(k)
    elif k == "count":
        rows.append(f"count {name}")
    elif k == "first":
        rows.append(f"first {name} {rng.randint(1, 8)}")
    elif k == "pairs":
        rows.append(f"pairs {name} {rng.choice(names)}")
    else:
        rows.append(f"{k} {name} {rng.choice(words)}")
rows.append("state")
print(len(rows))
print("\n".join(rows))
