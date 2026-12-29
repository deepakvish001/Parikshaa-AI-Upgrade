import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["bus", "bell", "gate", "shop"]
names = ["a", "b", "c"]
texts = ["bus-stop", "bell", "gate2", "shop_open", "late", "busy-gate", "go"]
steps, twice, built, rows = 0, 0, [], []
while len(rows) < q - 1:
    r = rng.random()
    if r < (0.06 if kind != "large" else 0.01):
        rows.append("clear")
        steps = twice = 0
    elif r < 0.35 and steps < 8:
        k = rng.choice(["tag", "number", "short", "skip", "twice"] if kind != "number" else ["number", "tag", "number", "skip"])
        if k == "twice":
            if twice == 2:
                continue
            twice += 1
        if k in ("tag", "skip"):
            rows.append(f"{k} {rng.choice(words)}")
        elif k == "short":
            rows.append(f"short {rng.randint(1, 30 if kind == 'large' else 12)}")
        else:
            rows.append(k)
        steps += 1
    elif r < 0.5 or not built:
        x = rng.choice(names)
        rows.append(f"build {x}")
        built.append(x)
    else:
        text = rng.choice(texts)
        if kind == "large":
            text = "".join(rng.choice("abcdefghij0123456789_-") for _ in range(rng.randint(20, 30)))
        rows.append(f"write {rng.choice(built)} {text}")
if not built:
    rows[-1:] = ["build a"]
    built.append("a")
rows.append(f"write {built[-1]} late")
print(len(rows))
print("\n".join(rows))
