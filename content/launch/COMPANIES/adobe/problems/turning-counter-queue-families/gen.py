import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["rao", "sen", "das"]
print(q)
total = 0
for i in range(q):
    if kind == "small":
        r = rng.random()
        k = rng.randint(1, 5)
    elif kind == "turny":
        r = rng.random()
        r = 0.9 if rng.random() < 0.3 else r
        k = rng.randint(1, 4)
    elif kind == "one":
        names = ["rao"]
        r = rng.random()
        k = rng.randint(1, 3)
    elif kind == "huge":
        r = 0.1 if i < q // 2 else rng.choice([0.5, 0.7, 0.1, 0.9, 0.97])
        k = rng.randint(9 * 10**8, 10**9) if r < 0.4 else rng.randint(1, 10**9)
    elif kind == "many":
        r = 0.1 if i < q // 2 else rng.choice([0.5, 0.7, 0.9, 0.97])
        names = ["a" + "bcdefgh"[rng.randint(0, 6)] for _ in range(2)]
        k = 1 if i < q // 2 else rng.randint(1, 4)
    else:
        r = rng.random()
        k = rng.randint(1, 10**9)
    if r < 0.4:
        print("JOIN", rng.choice(names), k)
    elif r < 0.6:
        print("SERVE", k)
    elif r < 0.75:
        print("QUIT", k)
    elif r < 0.9:
        print("FRONT")
    else:
        print("TURN")
