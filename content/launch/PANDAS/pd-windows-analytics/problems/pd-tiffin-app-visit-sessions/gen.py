import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
names = ["asha", "bala", "chitra", "dev", "esha", "farid"]
print(t)
for _ in range(t):
    m = n if kind in ("big", "one", "many") else rng.randint(1, n)
    gap = {"zero": 0, "huge": 1000000, "big": 30, "one": 50, "many": 100}.get(kind, rng.randint(1, 4))
    span = 1000000 if kind in ("big", "huge", "many") else 40 * m if kind == "one" else rng.randint(3, 3 * m + 3)
    print(m, gap)
    for i in range(m):
        if kind == "one":
            u = "asha"
        elif kind == "many":
            u = "u" + "".join(chr(97 + int(c)) for c in str(rng.randint(0, 2000)))
        else:
            u = names[rng.randrange(6 if kind in ("big", "huge") else 2)]
        a = rng.choice(["view", "cart", "pay"]) if kind != "nopay" else rng.choice(["view", "cart"])
        print(u, rng.randint(0, span), a)
