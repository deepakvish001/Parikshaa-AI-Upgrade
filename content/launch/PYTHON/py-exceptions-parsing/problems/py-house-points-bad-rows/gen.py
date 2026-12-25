import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
houses = ["red", "blue", "gold", "Red", "a b"]
def row():
    h = rng.choice(houses[:2] if kind == "two" else houses)
    eq = rng.choice(["=", "=", " = ", "= ", " ="])
    v = str(rng.randint(-20, 100 if kind != "big" else 10**6))
    r = rng.random()
    limit = 0.85 if kind == "bad" else 0.4
    if r >= limit:
        return h + eq + v
    return rng.choice(["", "", h, h + " " + v, h + "=", h + "=ten", h + "=1.5", "=" + v, "= " + v, h + "==" + v, h + "=1=2", "=", v])
rows = [row() for _ in range(n)]
if kind == "good":
    rows = [rng.choice(houses) + "=" + str(rng.randint(-5, 5)) for _ in range(n)]
if rows[-1] == "":
    rows[-1] = "end"
print(n)
print("\n".join(rows))
