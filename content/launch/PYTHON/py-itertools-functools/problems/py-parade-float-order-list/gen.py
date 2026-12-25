import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "distinct":
    floats = "".join(rng.sample(letters, n))
elif kind == "same":
    floats = rng.choice(letters) * n
elif kind == "two":
    floats = "".join(rng.choice("ab") for _ in range(n))
else:
    floats = "".join(rng.choice("abcd") for _ in range(n))
pool = sorted({a + b for a in floats for b in floats})
if kind == "free":
    m = 0
elif kind == "dense":
    m = min(30, len(pool))
elif kind == "distinct":
    m = rng.randint(0, 3)
else:
    m = rng.randint(0, min(30, len(pool), 4))
banned = rng.sample(pool, min(m, len(pool)))
print(floats)
print(len(banned))
for b in banned:
    print(b)
