import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, cmax, style = A[1], A[2], A[3], A[4]
print(q)
for k in range(q):
    if style == 1:
        if k < q // 2:
            print("parcel", rng.randint(hi // 2, hi))
        else:
            print("bus", rng.randint(1, cmax))
    elif k == q - 1 or rng.random() < 0.3:
        print("bus", rng.randint(1, cmax))
    else:
        print("parcel", rng.randint(1, hi))
