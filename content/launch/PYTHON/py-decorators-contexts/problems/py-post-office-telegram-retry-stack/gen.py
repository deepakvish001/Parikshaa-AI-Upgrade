import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

j, mk, kind = A[1], A[2], A[3]
print(j)
for _ in range(j):
    n = 0 if kind == "bare" else rng.randint(2, 3) if kind == "stack" else 1 if kind == "one" else rng.randint(0, 3)
    print(n)
    for _ in range(n):
        t = 1 if kind == "once" else 5 if kind == "max" else rng.randint(1, 5)
        print(t, "line" if kind == "max" else rng.choice(["busy", "down", "line"]))
    k = 0 if kind == "clear" else mk if kind == "max" else rng.randint(0, mk)
    if kind == "max":
        s = [rng.choice(["busy", "down"]) for _ in range(k)]
    elif kind == "address":
        s = [rng.choice(["busy", "address", "down", "ok"]) for _ in range(k)]
    elif kind == "one":
        s = [rng.choice(["busy", "busy", "busy", "ok"]) for _ in range(k)]
    elif kind == "stack":
        s = [rng.choice(["busy", "down", "busy", "down", "ok"]) for _ in range(k)]
    else:
        s = [rng.choice(["ok", "busy", "down", "address"]) for _ in range(k)]
    print(k, *s)
    print(5 if kind == "max" else rng.randint(1, 5), rng.choice(["Agra", "Surat", "Pune", "Kochi"]))
