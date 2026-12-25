import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size, q = A[1], A[2], A[3]
top = 10**18
if kind == "allfree":
    p = "?" * size
elif kind == "fixed":
    p = "".join(rng.choice("01") for _ in range(size))
elif kind == "lowstuck":
    half = size // 2
    p = "?" * half + "".join(rng.choice("01") for _ in range(size - half))
elif kind == "highstuck":
    half = size // 2
    p = "".join(rng.choice("01") for _ in range(half)) + "?" * (size - half)
elif kind == "gap":
    p = "?" + "0" * (size - 2) + "1" if size > 1 else "1"
elif kind == "slow":
    p = "?" + "1" * (size - 1)
elif kind == "comb":
    p = ("?0" * size)[:size]
elif kind == "ones":
    p = "1" * size
elif kind == "zeros":
    p = "0" * size
else:
    p = "".join(rng.choice("01??") for _ in range(size))
limit = min(top, (1 << size) + 3)
fit = [int("".join(rng.choice("01") if c == "?" else c for c in p), 2) for _ in range(30)]
xs = []
for i in range(q):
    t = rng.randint(0, 5)
    if t == 0:
        v = rng.randint(0, limit)
    elif t == 1:
        v = rng.choice(fit)
    elif t == 2:
        v = rng.choice(fit) + 1
    elif t == 3:
        v = rng.choice(fit) - 1
    elif t == 4:
        v = rng.randint(0, limit) >> rng.randint(0, size)
    else:
        v = rng.choice([0, limit, (1 << size) - 1, min(top, 1 << size)])
    xs.append(max(0, min(top, v)))
if kind == "slow":
    xs = [0 if i % 2 == 0 else rng.randint(0, 1000) for i in range(q)]
print(p)
print(q)
print(*xs)
