import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pairs = ["0 2", "0 3", "0 4", "1 3", "1 4", "2 0", "2 3", "2 4", "3 1", "3 4"]
plates = rng.sample(range(1, 10 ** 6 + 1), q)
addp = {"fill": 0.85, "move": 0.3}.get(kind, 0.55)
print(q)
for i in range(q):
    if kind == "bulk" and i < q * 2 // 3 or kind != "bulk" and rng.random() < addp:
        print("A" if rng.random() < 0.5 else "O", plates[i])
    else:
        pair = rng.choice(["0 2", "2 0", "1 3", "3 1"] if kind in ("cycle", "bulk") else pairs)
        if kind == "big" or kind == "bulk":
            k = 10 ** 9
        elif kind == "one":
            k = 1
        else:
            k = rng.choice([0, 1, 2, 3, 4, 6, 10 ** 9])
        print("M", pair, k)
