import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
print(n)
def num(): return "".join(rng.choice("0123456789") for _ in range(rng.randint(1, 5 if kind != "big" else 30)))
for _ in range(n):
    parts = []
    for _ in range(rng.randint(1, size)):
        t = rng.choice(["Rs" + num(), "Rs " + num(), "Rs" + num(), "Rs  " + num(), "Hrs" + num(), "2Rs" + num(), "rs" + num(), "RS " + num(),
                        "paid", "Rs", "Rs.", num(), "bal,Rs" + num(), "-Rs " + num(), ".Rs" + num()])
        if kind == "none":
            t = rng.choice(["cash", "Rs", "Hrs 4", num(), "Rs."])
        parts.append(t)
    s = ""
    for p in parts:
        if len(s) + len(p) + 1 > 200:
            break
        s += (" " if s else "") + p
    print(s or "ok")
