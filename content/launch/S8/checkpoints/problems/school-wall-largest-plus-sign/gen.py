import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "full":
    r = c = n
elif mode == "thin":
    r, c = rng.randint(1, 3), n
else:
    r, c = rng.randint(1, n), rng.randint(1, n)
    if n > 100:
        r = c = n
print(r, c)
for i in range(r):
    if mode == "full":
        print("." * c)
    elif mode == "few":
        print("".join("#" if rng.random() < 0.002 else "." for _ in range(c)))
    else:
        print("".join("#" if rng.random() < 0.2 else "." for _ in range(c)))
