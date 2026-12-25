import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(q, 1)
    order = list(range(q))
    rng.shuffle(order)
    for i in order:
        print("B", i * 10, i * 10 + 5)
else:
    q, gap, span, long = A[2], A[3], A[4], A[5]
    print(q, gap)
    used = []
    for i in range(q):
        if used and rng.random() < 0.2:
            print("C", rng.choice(used) if rng.random() < 0.8 else rng.randint(0, span))
        else:
            s = rng.randint(0, span - 1)
            used.append(s)
            print("B", s, min(span, s + rng.randint(1, long)))
