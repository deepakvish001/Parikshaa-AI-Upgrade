import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
cities = ["agra", "bhuj", "kota", "puri"]
def name(i):
    return "u" + "".join(chr(97 + int(c)) for c in str(i))
print(t)
for _ in range(t):
    e = n if kind in ("big", "one", "many") else rng.randint(0 if kind == "sparse" else 1, n)
    u = 1 if kind == "one" else n // 3 if kind == "many" else 40 if kind == "big" else rng.randint(1, 4)
    w = 500 if kind == "one" else 3000 if kind == "big" else 200 if kind == "many" else rng.randint(1, 8)
    span = 1000000 if kind == "one" else 20000 if kind == "big" else 500 if kind == "many" else rng.randint(3, 20)
    print(u, e, w)
    for i in range(u):
        print(name(i), cities[rng.randrange(4 if kind != "one" else 1)])
    for _ in range(e):
        print(name(rng.randrange(u)), rng.randint(0, span), rng.choice(["view", "view", "cart", "pay"]))
