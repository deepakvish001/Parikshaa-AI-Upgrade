import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, w, most, late, slow, kind = A[1], A[2], A[3], A[4], A[5], A[6]
need = [rng.randint(1, most) for _ in range(k)]
can = []
for i in range(w):
    if kind == "all":
        row = ["1"] * k
    elif kind == "one":
        row = ["0"] * k
        row[i % k] = "1"
    elif kind == "chain":
        row = ["0"] * k
        row[i % k] = row[(i + 1) % k] = "1"
    elif kind == "missing":
        row = [rng.choice("01") for _ in range(k)]
        row[k - 1] = "0"
    else:
        row = [rng.choice("01") for _ in range(k)]
        if rng.random() < 0.5:
            row[rng.randrange(k)] = "1"
    can.append(row)
if kind in ("random", "full"):
    for j in range(k):
        if all(row[j] == "0" for row in can):
            can[rng.randrange(w)][j] = "1"
print(k, w)
print(*need)
for i in range(w):
    if kind == "full":
        print(late, slow, "".join(can[i]))
    else:
        print(rng.randint(0, late), rng.randint(1, slow), "".join(can[i]))
