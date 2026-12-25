import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
size = 0
shown = 0
for i in range(q):
    if kind == "front":
        t, big = 1 if i < q - 1 else 4, 50
    elif kind == "title":
        t, big = 3 if i % 7 else 1, 50
    elif kind == "heavy":
        t, big = rng.randint(1, 3), 1000 if i < 990 else 1
    elif kind == "mix":
        t, big = rng.choices([1, 2, 3, 4], weights=[3, 3, 3, 2])[0], 50
    else:
        t, big = rng.choices([1, 2, 3, 4], weights=[3, 2, 3, 3])[0], 4
    if t == 4:
        m = 3 if kind in ("front", "title") else rng.randint(1, size + 2 if size < 40 else 40)
        if shown + m > 40000:
            m = 1
        shown += m
        print(4, m)
    else:
        k = 50 if kind in ("front", "title") else big if kind == "heavy" else rng.randint(1, big)
        size += k
        print(t, rng.randint(1, 100000), k)
