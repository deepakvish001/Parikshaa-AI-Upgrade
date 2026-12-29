import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, size, lost, kind = A[0], A[1], A[2], A[3], A[4]
block, district, out = [0] * size, [0] * size, []
centre = rng.randrange(size)
while len(out) < m:
    x = rng.random()
    card = rng.randrange(size)
    if kind == "cluster" and rng.random() < 0.7:
        card = min(size - 1, max(0, centre + rng.randint(-3, 3)))
    kilos = rng.choice([0, 5, 10, 15, 20, 25, 35]) if size < 64 else rng.randint(0, 1000)
    wrong = [c for c in range(size) if block[c] != district[c]] if x >= 0.72 else []
    if x < 0.72:
        where = "both"
        if rng.random() * 100 < lost:
            where = rng.choice(["block", "district"])
        out.append(f"{where} {card} {kilos}")
        if where != "district":
            block[card] = kilos
        if where != "block":
            district[card] = kilos
    elif x < 0.84:
        out.append("compare")
        centre = rng.randrange(size)
    elif x < 0.96:
        for c in rng.sample(wrong, rng.randint(0, min(len(wrong), 6))):
            out.append(f"fix {c}")
            district[c] = block[c]
    else:
        out.append("roots")
out = out[:m] + ["compare", "roots"]
print(len(out) + 1)
print(size)
print("\n".join(out))
