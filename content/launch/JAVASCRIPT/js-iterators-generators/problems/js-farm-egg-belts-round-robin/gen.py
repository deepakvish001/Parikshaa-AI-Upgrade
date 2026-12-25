import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, k, L, size, kind = A[1], A[2], A[3], A[4], A[5]
print(t)
for _ in range(t):
    kk = k if kind in ("big", "long", "drop") else rng.randint(1, k)
    if kind == "big":
        want = L
    elif kind in ("long", "drop"):
        want = L
    else:
        want = rng.randint(0, L)
    print(kk, want)
    for b in range(kk):
        pool = {"mix": ["list", "list", "endless", "jam"], "list": ["list"], "jam": ["list", "jam", "endless"], "end": ["endless", "list"], "big": ["list", "endless"], "long": ["endless"], "drop": ["list"]}[kind]
        what = rng.choice(pool)
        if kind == "drop" and b == 0:
            what = "endless"
        if what == "endless":
            print("endless", rng.randint(1, 1000), rng.choice([0, 1, rng.randint(0, 1000)]))
        else:
            c = rng.randint(0, size)
            print(" ".join([what, str(c)] + [str(rng.randint(1, 1000)) for _ in range(c)]))
