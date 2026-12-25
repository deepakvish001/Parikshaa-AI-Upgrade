import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 10**9
here = {}
print(q)
for k in range(q):
    asking = k == q - 1 or rng.random() < 0.4
    if kind == "wall":
        asking = k >= q // 2
    if not asking:
        gone = [x for x in (rng.sample(list(here), 1) if here and rng.random() < (0.6 if kind == "leave" else 0.15 if kind != "wall" else 0) else [])]
        if gone:
            x = gone[0]
            w = -min(here[x], 10000) if rng.random() < 0.6 else -rng.randint(1, min(here[x], 10000))
        else:
            if kind in ("tiny", "leave"):
                x, w = rng.randint(0, 8), rng.randint(1, 3)
            elif kind == "ties":
                x, w = rng.choice([2, 5, 9, 14]), 2
            elif kind == "ends":
                x, w = rng.choice([0, 1, big - 1, big]), 10000
            elif kind == "wall":
                x, w = rng.randint(0, big), rng.randint(1, 10000)
            else:
                x, w = rng.randint(0, big), rng.randint(1, 100)
        here[x] = here.get(x, 0) + w
        if here[x] == 0:
            del here[x]
        print(1, x, w)
        continue
    hi = 12 if kind in ("tiny", "leave") else 18 if kind == "ties" else big
    a, b = sorted([rng.randint(0, hi), rng.randint(0, hi)])
    r = rng.random()
    if r < (0.7 if kind == "wall" else 0.4):
        a, b = 0, big
    elif r < 0.55 and here:
        a = b = rng.choice(list(here))
    elif kind == "ends" and r < 0.7:
        a, b = rng.choice([(0, 0), (big, big), (1, big - 1)])
    print(2, a, b)
