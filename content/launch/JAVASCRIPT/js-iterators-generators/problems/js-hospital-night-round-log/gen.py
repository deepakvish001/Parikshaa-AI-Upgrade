import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
beds = ["b%d" % (i + 1) for i in range(n)]
print(n, q)
print(*beds)
weights = {"mix": (60, 10, 20, 10), "walk": (92, 0, 6, 2), "stop": (40, 30, 5, 25), "fire": (50, 5, 35, 10), "alarm": (25, 2, 68, 5)}[kind]
for i in range(q):
    c = rng.choices(["next", "stop", "alarm", "new"], weights)[0]
    if i == 0 and c == "new":
        c = "next"
    if c == "stop":
        print("stop x%d" % rng.randint(1, 9))
    elif c == "alarm":
        print("alarm " + rng.choice(["fire", "drip", "bell"] if kind != "walk" else ["drip", "bell"]))
    else:
        print(c)
