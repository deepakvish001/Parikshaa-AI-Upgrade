import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = A[2]
print(t)
for i in range(t):
    if kind == "small":
        x = rng.randint(1, 999)
    elif kind == "zeros":
        x = int(str(rng.randint(1, 9)) + "".join(rng.choice("000059") for _ in range(rng.randint(1, 12))))
    elif kind == "nines":
        x = int("".join(rng.choice("987") for _ in range(rng.randint(1, 18))))
    elif kind == "huge":
        x = rng.randint(10**17, 10**18 - 1)
    elif kind == "round":
        x = rng.randint(1, 9) * 10 ** rng.randint(0, 17)
    else:
        x = rng.randint(1, 10 ** rng.randint(1, 18))
    print(x)
