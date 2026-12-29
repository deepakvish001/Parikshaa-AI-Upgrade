import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
rows, made = [], 0
while len(rows) < q - 3:
    x = rng.random()
    recent = f"o{rng.randint(max(1, made - 12), max(1, made))}"
    if x < 0.6:
        if rng.random() < 0.96:
            made += 1
        side = rng.choice(["buy", "sell"])
        middle = 50000 if big else 20
        away = rng.randint(-2, 3) * (100 if big else 1)
        price = middle - away if side == "buy" else middle + away
        quantity = rng.randint(1, 100000 if big else 9)
        how = rng.choice(["stay"] * 5 + ["now", "all", "least", "least"] + (["least"] * 5 if kind == "own" else []))
        if how == "least":
            how += f" {rng.randint(1, 100000 if big else 9)}"
        rows.append(f"{side} o{max(1, made)} {price} {quantity} {how}")
    elif x < 0.73:
        rows.append(f"change {recent} {rng.randint(1, 100000 if big else 12)}")
    elif x < 0.78:
        rows.append(f"cancel {recent}")
    elif x < 0.84:
        rows.append(f"left {recent}")
    elif x < 0.95:
        rows.append(rng.choice(["bids", "asks"]))
    elif x < 0.98 or kind != "two":
        rows.append("tape")
    else:
        rows.append(f"share {rng.randint(1, 2)}")
        made = rng.randint(0, made)
rows += ["bids", "asks", "tape"]
print(len(rows))
print("\n".join(rows))
