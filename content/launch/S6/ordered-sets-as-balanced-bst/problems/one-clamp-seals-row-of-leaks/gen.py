import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, wmax, style = A[1], A[2], A[3], A[4]
print(q)
for k in range(q):
    if style == 1:
        if k < q // 2:
            print("leak", rng.randrange(hi + 1))
        else:
            print("clamp", rng.randrange(hi + 1), 0)
    elif k == q - 1 or rng.random() < 0.3:
        print("clamp", rng.randrange(hi + 1), rng.randrange(wmax + 1))
    else:
        print("leak", rng.randrange(hi + 1))
