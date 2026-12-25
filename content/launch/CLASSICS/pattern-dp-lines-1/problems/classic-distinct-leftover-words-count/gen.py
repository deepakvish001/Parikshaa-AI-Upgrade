import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"
if kind == "random":
    s = "".join(rng.choice(abc) for _ in range(n))
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "few":
    s = "".join(rng.choice("xyz") for _ in range(n))
elif kind == "same":
    s = rng.choice(abc) * n
elif kind == "cycle":
    s = "".join(abc[i % 26] for i in range(n))
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice(abc[:4]) * rng.randint(1, 5)
    s = s[:n]
elif kind == "distinct":
    s = "".join(rng.sample(abc, min(n, 26)))
else:
    s = "".join(rng.choice(abc[:rng.randint(2, 26)]) for _ in range(n))
print(s)
