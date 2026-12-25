import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, b, r, kind = A[1], A[2], A[3], A[4]
offices = ["agra", "bhuj", "kota", "puri"]
print(t)
for _ in range(t):
    big = kind in ("big", "bignums")
    nb = b if big else rng.randint(1, b)
    nr = r if big else rng.randint(0, r)
    if kind == "none":
        nr = 0
    top = max(4, nb // 3 if kind != "bignums" else nb)
    keys = set()
    while len(keys) < nb:
        keys.add((rng.choice(offices), rng.randint(1, max(top, nb // 2))))
    keys = sorted(keys)
    rng.shuffle(keys)
    print(nb, nr)
    for o, n in keys:
        print(o, n, rng.choice(["asha", "ravi", "meena", "john"]))
    made = []
    for _ in range(nr):
        x = rng.random()
        if made and x < 0.25:
            made.append(rng.choice(made))
        elif x < 0.6 or kind == "all":
            made.append(rng.choice(keys))
        else:
            made.append((rng.choice(offices), rng.randint(1, max(top, nb // 2) + 2)))
    for o, n in made:
        print(o, n)
