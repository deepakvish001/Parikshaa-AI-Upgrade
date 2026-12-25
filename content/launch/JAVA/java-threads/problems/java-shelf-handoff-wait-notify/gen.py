import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
full, sleeper, held = False, None, 0
for i in range(q):
    bell = {"bells": 0.5, "nobell": 0.0}.get(kind, 0.2)
    if rng.random() < bell:
        print("B")
        continue
    if sleeper == "P":
        op = "T"
    elif sleeper == "T":
        op = "P"
    else:
        p = {"puts": 0.8, "takes": 0.2}.get(kind, 0.5)
        op = "P" if rng.random() < p else "T"
    w = "".join(rng.choice("ab" if kind == "same" else "abcdefgh") for _ in range(rng.randint(1, 1 if kind == "same" else 8)))
    print("P " + w if op == "P" else "T")
    if op == "P":
        if full:
            sleeper = "P"
        elif sleeper == "T":
            sleeper = None
        else:
            full = True
    else:
        if not full:
            sleeper = "T"
        elif sleeper == "P":
            sleeper = None
        else:
            full = False
