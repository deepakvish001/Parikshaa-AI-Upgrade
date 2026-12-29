import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["chai", "dosa", "bell", "milk", "news", "lamp", "tap"]
weights = {
    "mix": (5, 1, 1, 2, 2, 2, 2, 2, 5),
    "cancel": (5, 1, 0, 1, 6, 1, 5, 5, 5),
    "every": (3, 2, 1, 1, 2, 1, 2, 3, 6),
    "nested": (3, 1, 1, 5, 3, 6, 1, 1, 3),
}[kind]
near = 4 if kind != "every" else 9
print(q)
made, repeated = 0, 0
for i in range(q):
    what = rng.choices(["after", "every", "bad", "chain", "stop", "nudge", "cancel", "next", "tick"], weights)[0]
    if what == "every" and repeated == 5:
        what = "after"
    if i == q - 1:
        what = "tick"
    name = rng.choice(names)
    if what in ("after", "bad", "nudge"):
        print(what, rng.randint(0, near), name)
        made += 1
    elif what == "every":
        print("every", rng.randint(1, near), name)
        made, repeated = made + 1, repeated + 1
    elif what == "chain":
        print("chain", rng.randint(0, near), rng.randint(0, 2), name)
        made += 1
    elif what == "stop":
        made += 1
        print("stop", rng.randint(0, near), rng.randint(max(1, made - 4), made + 2), name)
    elif what == "cancel":
        print("cancel", rng.randint(max(1, made - 4), made + 1))
    elif what == "next":
        print("next")
    else:
        print("tick", rng.randint(20, 50) if kind == "every" and rng.random() < 0.4 else rng.randint(0, near))
