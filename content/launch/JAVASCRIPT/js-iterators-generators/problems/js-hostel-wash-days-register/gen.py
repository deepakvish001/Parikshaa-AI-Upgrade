import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
off = rng.randint(2, 4)
gap = rng.randint(1, 4)
first = rng.randint(1, 9)
last = first + rng.randint(0, 20)
if kind == "exact":
    last = first + gap * rng.randint(0, 6)
elif kind == "before":
    last = rng.randint(0, first - 1)
elif kind == "closed":
    off = rng.randint(2, 10)
    first, gap = off * rng.randint(1, 5), off * rng.randint(1, 3)
    last = first + gap * rng.randint(0, 9)
elif kind == "big":
    first, gap, off, last = rng.randint(1, 9), 1, rng.randint(2, 10), 100000
elif kind == "bigclosed":
    off = 10
    first, gap, last = 10, 10, 100000
print(first, gap, off, last)
print(q)
made = []
for i in range(q):
    r = rng.randint(0, 9)
    s = rng.randint(0, 2)
    if not made or r == 0:
        made.append(s)
        print("make", s)
    elif r < 7:
        print("next", rng.choice(made))
    else:
        print("rest", rng.choice(made), rng.randint(1, 50 if kind == "big" else 4))
