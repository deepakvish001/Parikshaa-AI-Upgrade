import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
names = ["hall", "cook", "band", "tent", "photo", "lights", "horse", "sweets"]
out, k = [], 0
def plan(bad):
    m = rng.randint(1, 8) if kind != "short" else rng.randint(1, 4)
    chosen = rng.sample(names, m)
    refused = rng.randrange(m) if bad else m
    if bad and m > 1 and rng.random() < 0.8:
        refused = m - 1
    return " ".join(f"{s}:{'no' if i == refused or (i > refused and rng.random() < 0.3) else 'ok'}:{rng.choice([0, 0, 0, 1, 2, 5]) if kind != 'sweep' else rng.choice([0, 0, 0, 1])}" for i, s in enumerate(chosen))
while len(out) < n:
    if kind == "sweep":
        steps = plan(rng.random() < 0.75)
        for at in range(1, 24):
            k += 1
            out.append(f"book w{k} {at} {steps}")
        continue
    if rng.random() < 0.1:
        out.append("restart")
        continue
    k += 1
    c = rng.choice([0, 1, 1, 2, 3, 6, 12])
    top = rng.choice([4, 10, 20])
    crashes = ",".join(str(rng.randint(1, top)) for _ in range(c)) or "-"
    out.append(f"book w{k} {crashes} {plan(rng.random() < 0.65)}")
out = out[:n]
print(len(out))
print("\n".join(out))
