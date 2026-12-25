import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c = max(1, A[1])
q = max(1, A[2])
kind = A[3]
if kind == "exact":
    seats = [rng.randint(1, 5) for _ in range(c)]
elif kind == "full":
    seats = [0] * c
elif kind == "roomy":
    seats = [1000] * c
else:
    seats = [rng.randint(0, 20) for _ in range(c)]
print(c, q)
print(*seats)
left = seats[:]
for i in range(q):
    coach = rng.randint(1, c)
    if rng.random() < (0.5 if kind == "ghost" else 0.1):
        coach = c + rng.randint(1, 3)
    if kind == "exact" and coach <= c and rng.random() < 0.6:
        n = max(1, left[coach - 1])
    elif kind == "roomy":
        n = rng.randint(1, 1000)
    else:
        n = rng.randint(1, 10)
    if coach <= c and n <= left[coach - 1]:
        left[coach - 1] -= n
    print(rng.randint(1, 2), coach, n)
