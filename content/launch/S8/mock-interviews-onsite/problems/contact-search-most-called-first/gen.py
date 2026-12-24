import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, pool, kind = A[1], A[2], A[3]
print(q)
if kind == 1:
    letters = "abcdefghijklmnopqrstuvwxyz"
    for i in range(q):
        if i < q // 2:
            print("C", "".join(rng.choice(letters) for _ in range(10)))
        else:
            print("F", rng.choice(letters))
else:
    letters = "abc"
    names = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 4 if q <= 100 else 10))) for _ in range(pool)]
    for i in range(q):
        if i < q - 1 and rng.random() < 0.6:
            print("C", rng.choice(names))
        else:
            w = rng.choice(names)
            print("F", w[:rng.randint(1, min(len(w), 3))])
