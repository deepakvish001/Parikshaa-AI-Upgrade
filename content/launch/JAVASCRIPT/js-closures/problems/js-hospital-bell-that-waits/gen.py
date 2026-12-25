import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

wait, longest, q, kind = A[1], A[2], A[3], A[4]
beds = {"one": 1, "two": 2, "few": 4, "many": 100}[kind]
step = max(1, wait * 2 // (3 if kind == "one" else 2))
if kind == "many":
    step = max(1, wait // 40)
print(wait, longest, q)
t = 0
for _ in range(q):
    t += rng.choice([0, 1, rng.randint(0, step), rng.randint(0, step), wait if rng.random() < 0.3 else 0])
    t = min(t, 1000000000)
    r = rng.random()
    if r < 0.12:
        print(t, "n")
    elif r < 0.2:
        print(t, "c", rng.randint(1, beds))
    else:
        print(t, "p", rng.randint(1, beds))
