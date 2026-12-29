import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["pin", "pins", "mess", "gate", "room", "secret", "3", "4", "5", "night"]
top = {"same": 2, "wide": 100}.get(kind, 6)
rows = []
steps = 0
def text():
    k = rng.randint(1, 20 if kind == "wide" else 7)
    return f"{k} " + " ".join(rng.choice(words) for _ in range(k))
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05 or steps > 25:
        rows.append("new")
        steps = 0
    elif x < 0.45:
        k = rng.choice(["hide", "keep", "flip", "count"])
        tail = {"hide": " " + rng.choice(words), "keep": f" {rng.randint(1, 9)}"}.get(k, "")
        rows.append(f"{k} {rng.randint(1, top)}{tail}")
        steps += 1
    elif x < 0.55:
        rows.append(f"remove {rng.randint(1, top)}")
    elif x < 0.8:
        rows.append("run " + text())
    else:
        rows.append(f"upto {rng.randint(1, top)} " + text())
rows.append("run " + text())
print(q)
print("\n".join(rows))
