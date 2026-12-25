import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
letters = "abcdefghijklmnopqrstuvwxyz"
for _ in range(q):
    if kind == "short":
        room, n, rate = rng.randint(1, 9), rng.randint(1, 3), rng.randint(0, 9)
    elif kind == "full":
        room, n, rate = rng.randint(10**6, 10**7 - 1), 12, rng.randint(10**5, 10**6 - 1)
    elif kind == "over":
        room, n, rate = rng.randint(10**7, 999999999), rng.randint(13, 20), rng.randint(10**6, 99999999)
    else:
        room = rng.randint(1, 10 ** rng.randint(1, 9) - 1)
        n = rng.randint(1, 20)
        rate = rng.randint(0, 10 ** rng.randint(1, 8) - 1)
    print(room, "".join(rng.choice(letters) for _ in range(n)), rate)
