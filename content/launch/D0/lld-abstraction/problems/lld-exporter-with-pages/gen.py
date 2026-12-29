import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meera", "kabir", "zoya", "room-7"]
top = 10000 if kind == "large" else 20
rows, held, exports = [], 0, 0
def use():
    k = rng.choice(["tags", "tags", "text"] if kind == "own" else ["csv", "text", "text", "tags"])
    p = rng.randint(1, 50 if kind == "large" else 3)
    rows.append(f"{k} {p}" + (f" {rng.randint(1, top)}" if k == "text" else ""))
use()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08 and kind != "large" or held == 200:
        if held < 200 or rng.random() < 0.3:
            rows.append("clear")
            held = 0
        else:
            use()
    elif x < 0.6 and held < 200:
        rows.append(f"row {rng.choice(names)} {rng.randint(1, top)}")
        held += 1
    elif x < 0.72 or exports == 99:
        use()
    else:
        rows.append("export")
        exports += 1
rows.append("export")
print(q)
print("\n".join(rows))
