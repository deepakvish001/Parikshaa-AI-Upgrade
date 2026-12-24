import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode = A[1], A[2]
if mode == "full":
    k = q // 2
    print(k, q)
    for i in range(k):
        print("A", i + 1)
    cur, nxt = k, k + 1
    for i in range(q - k):
        if i % 2 == 0:
            print("L", cur)
        else:
            print("A", nxt)
            cur = nxt
            nxt += 1
else:
    k = A[3]
    print(k, q)
    here, nxt = [], 1
    ids = list(range(1, q + 1))
    rng.shuffle(ids)
    for i in range(q):
        if here and rng.random() < 0.4:
            print("L", here.pop(rng.randrange(len(here))))
        else:
            print("A", ids[nxt - 1])
            here.append(ids[nxt - 1])
            nxt += 1
