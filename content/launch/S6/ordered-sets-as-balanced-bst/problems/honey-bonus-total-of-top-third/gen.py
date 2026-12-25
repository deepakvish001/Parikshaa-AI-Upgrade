import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, removes = A[1], A[2], A[3]
print(q)
have = []
for _ in range(q):
    if have and rng.randrange(100) < removes:
        i = rng.randrange(len(have))
        have[i], have[-1] = have[-1], have[i]
        print("remove", have.pop())
    else:
        v = rng.randint(1, hi)
        have.append(v)
        print("add", v)
