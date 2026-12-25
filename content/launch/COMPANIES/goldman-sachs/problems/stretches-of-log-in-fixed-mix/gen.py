import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind == "mix":
    n = rng.randint(1, 30)
    x, y, z = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    s = "".join(rng.choice("BSR") for _ in range(n))
elif kind == "planted":
    x, y, z = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 2)
    s = ""
    for _ in range(rng.randint(1, 5)):
        block = list("B" * x + "S" * y + "R" * z)
        rng.shuffle(block)
        s += "".join(block)
elif kind == "same":
    f = rng.randint(2, 3)
    x = y = z = f
    s = "BSR" * rng.randint(1, 8)
elif kind == "two":
    n = rng.randint(1, 25)
    x, y, z = 1, 1, 1
    s = "".join(rng.choice("BS") for _ in range(n))
elif kind == "large":
    x, y, z = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    s = "".join(rng.choice("BSR") for _ in range(200000))
elif kind == "cycle":
    x = y = z = rng.choice([1, 1000])
    s = ("BSR" * 66667)[:200000]
elif kind == "ratio":
    x, y, z = 2, 1, 1
    s = ("BBSR" * 50000)
elif kind == "huge":
    x, y, z = 1000, 999, 998
    a = rng.randint(1000, 90000)
    s = "B" * a + "S" * rng.randint(1000, 90000)
    s += "R" * rng.randint(1, 200000 - len(s))
else:
    x, y, z = 3, 5, 7
    s = ""
    while len(s) < 199900:
        block = list("B" * 3 + "S" * 5 + "R" * 7)
        rng.shuffle(block)
        s += "".join(block)
print(x, y, z)
print(s)
