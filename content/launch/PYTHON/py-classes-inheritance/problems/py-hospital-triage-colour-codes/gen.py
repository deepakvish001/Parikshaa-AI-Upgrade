import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["RED", "YELLOW", "GREEN", "BLUE", "CRITICAL", "red", "Blue", "PINK", "stepup", "value"]
if kind == "good":
    words = words[:5]
if kind == "red":
    words = ["RED", "CRITICAL", "YELLOW"]
print(q)
for _ in range(q):
    t = rng.choice(["NAME", "CODE", "ADMIT", "ADMIT", "UP", "BOARD"])
    if t == "BOARD":
        print(t)
    elif t == "CODE":
        print(t, rng.choice([rng.randint(1, 4), rng.randint(0, 5), -100, 100]))
    else:
        print(t, rng.choice(words))
