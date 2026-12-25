import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
if kind == "tiny":
    n, w = rng.randint(1, 3), rng.randint(0, 3)
elif kind == "nowait":
    n, w = rng.randint(1, 4), 0
elif kind == "seats":
    n, w = rng.randint(4, 8), rng.randint(1, 3)
elif kind in ("queue", "seniors"):
    n, w = rng.randint(1, 2), 100000
elif kind == "huge":
    n, w = 10**9, 100000
elif kind == "mixed":
    n, w = rng.randint(100, 500), rng.randint(1000, 100000)
else:
    n, w = 1, 100000
print(n, w, q)
made = 0
names = ["asha", "ravi", "meena", "om", "zoya", "kabirdas"]
for i in range(q):
    r = rng.random()
    if kind == "long":
        if i < q // 2:
            print("BOOK", rng.choice(names), 1 if i % 50 == 0 else 0)
            made += 1
        else:
            if r < 0.9:
                print("STATUS", rng.randint(made * 3 // 4, made))
            elif r < 0.95:
                print("AT", rng.randint(1, made))
            else:
                print("CANCEL", rng.randint(1, made))
        continue
    book = {"seats": 0.45, "queue": 0.45, "seniors": 0.45}.get(kind, 0.4)
    if r < book:
        print("BOOK", rng.choice(names), int(rng.random() < (0.6 if kind == "seniors" else 0.3)))
        made += 1
    elif r < 0.68:
        print("CANCEL", rng.randint(1, made + 2))
    elif r < 0.83:
        print("STATUS", rng.randint(max(1, made - 20), made + 2))
    elif r < 0.93:
        print("AT", rng.randint(1, max(1, min(made, w if w else 1)) + 1))
    else:
        print("REPORT")
