import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, t, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
def name(i):
    return "".join(letters[(i // 26 ** k) % 26] for k in range(4))
if kind == "mix":
    a = [name(rng.randrange(8)) for _ in range(m)]
    b = [name(rng.randrange(8)) for _ in range(t)]
elif kind == "same":
    a = [name(rng.randrange(max(1, m))) for _ in range(m)]
    b = [rng.choice(a) for _ in range(t)] if m else []
elif kind == "apart":
    a = [name(2 * i) for i in range(m)]
    b = [name(2 * i + 1) for i in range(t)]
elif kind == "inside":
    a = [name(i) for i in range(m)]
    b = [name(i) for i in range(t)]
else:
    a = [name(rng.randrange(m + t)) for _ in range(m)]
    b = [name(rng.randrange(m + t)) for _ in range(t)]
print(m, *a)
print(t, *b)
