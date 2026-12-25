import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
step = rng.randint(1, 5)
if kind == "huge":
    first, step, last = -10**12 + rng.randint(0, 9), rng.randint(1, 10**9), 10**12 - rng.randint(0, 9)
elif kind == "empty":
    first = rng.randint(-5, 5)
    last = first - rng.randint(1, 5)
elif kind == "exact":
    first = rng.randint(-9, 9)
    last = first + step * rng.randint(0, 5)
else:
    first = rng.randint(-9, 9)
    last = first + rng.randint(0, 25)
print(first, step, last)
print(q)
made = []
for i in range(q):
    r = rng.randint(0, 9)
    s = rng.randint(0, 2)
    if i == q - 1 and not made:
        print("take", rng.randint(1, 6))
    elif not made or r == 0:
        made.append(s)
        print("make", s)
    elif r < 6:
        print("next", rng.choice(made))
    elif r < 8:
        print("take", rng.randint(1, 50 if kind == "huge" else 8))
    else:
        print("rest", rng.choice(made), rng.randint(1, 50 if kind == "huge" else 5))
