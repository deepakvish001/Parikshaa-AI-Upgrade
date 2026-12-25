import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

L, c, d, kind = A[1], A[2], A[3], A[4]
d = min(d, L)
c = min(c, L)
if kind == "first":
    a = list(range(1, d + 1))
elif kind == "odd":
    a = list(range(1, L + 1, 2))[:d]
elif kind == "big":
    a = list(range(L, L - d, -1))
elif kind == "multiples":
    step = rng.randint(2, 3)
    a = list(range(step, L + 1, step))[:d] or [L]
elif kind == "exact":
    a = sorted({L // k for k in range(1, 40) if L % k == 0})[:d] or [L]
else:
    a = rng.sample(range(1, L + 1), d)
rng.shuffle(a)
print(L, c, len(a))
print(*a)
