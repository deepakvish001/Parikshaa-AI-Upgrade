import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, trains, mmax, style = A[1], A[2], A[3], A[4]
print(q)
for k in range(q):
    r = rng.random()
    if style == 1:
        if k < q // 2:
            print("delay", k % trains + 1, rng.randint(1, mmax))
        else:
            print("board")
    elif k == q - 1 or r < 0.25:
        print("board")
    elif r < 0.4:
        print("arrive", rng.randint(1, trains))
    else:
        print("delay", rng.randint(1, trains), rng.randint(1, mmax))
