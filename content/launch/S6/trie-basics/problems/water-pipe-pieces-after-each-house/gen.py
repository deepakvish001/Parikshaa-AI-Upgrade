import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, al, share = A[1], A[2], A[3], A[4]
live = []
print(q)
for _ in range(q):
    if live and rng.randint(1, 100) > share:
        i = rng.randrange(len(live))
        live[i], live[-1] = live[-1], live[i]
        print("-", live.pop())
    else:
        w = "".join(rng.choice(al) for _ in range(rng.randint(1, size)))
        live.append(w)
        print("+", w)
