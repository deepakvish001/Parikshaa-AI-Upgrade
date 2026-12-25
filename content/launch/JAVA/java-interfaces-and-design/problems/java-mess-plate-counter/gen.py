import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "oneplate":
    print("order roti 1000")
    for _ in range(q - 1):
        print("ghee 1")
else:
    made = 0
    big = 1000 if kind == "big" else 13
    for _ in range(q):
        r = rng.randint(1, 10)
        if made == 0 and kind != "none" or r <= (8 if kind == "many" else 3):
            k = rng.choice(["roti", "rice", "chai"] if kind != "odd" else ["roti", "Roti", "dosa", "chai", "RICE"])
            print("order", k, rng.choice([1, 5, 6, 7, 12, 13, big]) if kind != "same" else 6)
            made += k in ("roti", "rice", "chai")
        else:
            print(rng.choice(["ghee", "ghee", "bill"]), rng.randint(1, max(1, made + (2 if kind != "many" else 0))))
