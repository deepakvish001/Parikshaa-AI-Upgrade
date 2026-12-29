import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
steps = ["fetch", "compile", "test", "pack", "clean"]
def some(p):
    return ",".join(s for s in steps if rng.random() < p) or "-"
print(q)
for i in range(q):
    x = rng.random()
    if i and x < 0.15:
        print("again")
    elif x < (0.25 if kind != "script" else 0.17):
        print(rng.choice(["library", "quick"]))
    elif x < (0.45 if kind == "mix" else 0.2 if kind == "script" else 0.8):
        print("changed", rng.randint(0, 1))
    else:
        print("script", some(0.25), some(0.3 if kind != "script" else 0.5))
