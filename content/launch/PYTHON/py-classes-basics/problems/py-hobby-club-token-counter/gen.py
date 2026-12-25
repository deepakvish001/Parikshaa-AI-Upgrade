import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
pool = ["a", "b", "c"] if kind in ("few", "one") else ["".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 8))) for _ in range(400 if kind == "many" else 8)]
cap = 1 if kind == "one" else 100 if kind == "clubs" else 5
clubs = 0
for _ in range(q):
    if clubs == 0 or (clubs < cap and rng.random() < (0.3 if kind == "clubs" else 0.12)):
        print("N", rng.choice(["art", "chess", "drama"]))
        clubs += 1
        continue
    op = rng.choice("JJJJJJJJLT") if kind == "many" else rng.choice("JJJLLT")
    i = rng.randint(1, clubs)
    if kind == "many" and op == "L" and rng.random() < 0.8:
        op = "J"
    if op == "J":
        print("J", i, rng.choice(pool))
    elif op == "L":
        print("L", i)
    else:
        print("T")
