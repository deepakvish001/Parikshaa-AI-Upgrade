import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["asha", "ravi", "meena7", "jo", "kabir", "zoya2"]
if kind == "large":
    pool = [w + str(i) for w in ("asha", "ravi", "mo") for i in range(200)] + ["om", "tara", "vir", "ila"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.002 if kind == "large" else 0.06):
        rows.append("new")
    elif x < 0.16:
        rows.append("block " + rng.choice(pool))
    elif x < (0.17 if kind == "large" else 0.2):
        rows.append("nodigits")
    elif x < 0.28:
        rows.append("members")
    else:
        desk = rng.choice(["player", "coach", "guest"] if kind != "guest" else ["guest", "guest", "coach"])
        low, high = {"player": (9, 16), "coach": (1, 4), "guest": (4, 10)}[desk]
        rows.append(f"{desk} {rng.choice(pool)} {rng.randint(low, high)}")
rows.append("members")
print(q)
print("\n".join(rows))
