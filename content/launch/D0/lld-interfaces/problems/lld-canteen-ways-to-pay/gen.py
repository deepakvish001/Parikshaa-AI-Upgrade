import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "john"]
have, rows = [], []
top = 100000 if kind == "large" else 90
def make():
    name = rng.choice(names)
    k = rng.choice(["upi", "coupons"] if kind == "own" else ["cash", "upi", "khata", "coupons"])
    if name not in have:
        have.append(name)
    a, b = rng.randint(top // 3, top), rng.randint(top // 8, top // 2)
    if k == "coupons":
        a = rng.randint(1, 4)
    rows.append(f"{k} {name} {a} {b}" if k in ("upi", "coupons") else f"{k} {name} {a}")
make()
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.2:
        make()
    elif x < 0.7:
        rows.append(f"bill {rng.choice(have)} {rng.randint(1, top // 2)}")
    elif x < 0.85:
        rows.append(f"left {rng.choice(have)}")
    else:
        rows.append(rng.choice(["taken", "refused"]))
rows += ["taken", "refused"]
print(len(rows))
print("\n".join(rows))
