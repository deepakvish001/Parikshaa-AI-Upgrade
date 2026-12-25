import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q wv wb [mode]. mode: deep (scans, then voids, then returns), drain (voids and returns on an
# empty or short bill), rescan (a scan lands between a void and a return).
if len(A) > 4:
    q, mode = A[1], A[4]
    print(q)
    if mode == "deep":
        keys = ["S"] * (q // 3) + ["V"] * (q // 3)
        keys += ["B"] * (q - len(keys))
    elif mode == "drain":
        keys = []
        while len(keys) < q:
            keys += ["S"] * rng.randint(1, 2) + ["V"] * rng.randint(3, 5) + ["B"] * rng.randint(3, 5)
    else:
        keys = []
        while len(keys) < q:
            keys += ["S", "S", "V"] + ["S"] + ["B"] * rng.randint(1, 3)
    for k in keys[:q]:
        print("S %d" % rng.randint(1, 1000) if k == "S" else k)
    sys.exit()
q, wv, wb = A[1], A[2], A[3]
print(q)
for _ in range(q):
    x = rng.randint(1, 100)
    if x <= wv:
        print("V")
    elif x <= wv + wb:
        print("B")
    else:
        print("S", rng.randint(1, 1000))
