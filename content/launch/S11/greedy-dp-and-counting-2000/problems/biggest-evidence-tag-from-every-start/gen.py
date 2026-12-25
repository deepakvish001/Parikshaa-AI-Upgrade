import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "random":
    s = "".join(str(rng.randint(0, 9)) for _ in range(n))
elif kind == "two":
    s = "".join(rng.choice("12") for _ in range(n))
elif kind == "equal":
    s = str(rng.randint(1, 9)) * n
elif kind == "up":
    s = "".join(sorted(str(rng.randint(0, 9)) for _ in range(n)))
elif kind == "down":
    s = "".join(sorted((str(rng.randint(0, 9)) for _ in range(n)), reverse=True))
elif kind == "saw":
    s = "".join(str(9 - i % 10) for i in range(n))
elif kind == "rise":
    s = "".join(str(i % 10) for i in range(n))
elif kind == "nines":
    s = "".join("9" if rng.random() < 0.02 else "8" for _ in range(n))
elif kind == "lastbig":
    s = "1" * (n - 1) + "9"
elif kind == "zeros":
    s = "".join(rng.choice("0001") for _ in range(n))
print(n, k)
print(s)
