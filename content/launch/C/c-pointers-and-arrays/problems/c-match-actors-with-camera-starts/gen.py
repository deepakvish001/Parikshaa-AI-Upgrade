import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, hi, w, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "same":
    a = [hi] * n
    b = [hi] * m
elif kind == "shift":
    a = [i * 3 for i in range(n)]
    b = [i * 3 + w + rng.choice([0, 0, 1]) for i in range(m)]
elif kind == "late":
    a = [rng.randint(hi // 2, hi) for _ in range(n)]
    b = [rng.randint(0, hi) for _ in range(m)]
elif kind == "top":
    a = [rng.randint(10**9 - hi, 10**9) for _ in range(n)]
    b = [rng.randint(10**9 - hi, 10**9) for _ in range(m)]
else:
    a = [rng.randint(0, hi) for _ in range(n)]
    b = [rng.randint(0, hi) for _ in range(m)]
print(w)
print(n, *sorted(a))
print(m, *sorted(b))
