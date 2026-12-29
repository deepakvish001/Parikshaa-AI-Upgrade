import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
far = 1000 if big else 6
riders = [f"r{i}" for i in range(1, (31 if big else 5))]
spot = lambda: f"{rng.randint(0, far)} {rng.randint(0, far)}"
rows, made = [], 0
first = {"own": "mixed 3", "fewest": "fewest"}.get(kind, "nearest")
rows.append(first)
while len(rows) < q - 1:
    x = rng.random()
    recent = f"o{rng.randint(max(1, made - (60 if big else 7)), max(1, made))}"
    r = rng.choice(riders)
    if x < 0.08:
        rows.append(f"rider {r} {spot()}")
    elif x < 0.38:
        if rng.random() < 0.95:
            made += 1
        rows.append(f"order o{max(1, made)} {spot()} {spot()}")
    elif x < 0.64:
        rows.append(f"delivered {recent}")
    elif x < 0.72:
        rows.append(f"cancel {recent}")
    elif x < 0.77:
        rows.append(f"rest {r}")
    elif x < 0.84:
        rows.append(f"back {r}")
    elif x < 0.93:
        rows.append(f"status {recent}")
    elif x < 0.95:
        rows.append(rng.choice(["nearest", "fewest", f"mixed {rng.randint(0, 9)}", first]))
    else:
        rows.append("log")
rows.append("log")
print(len(rows))
print("\n".join(rows))
