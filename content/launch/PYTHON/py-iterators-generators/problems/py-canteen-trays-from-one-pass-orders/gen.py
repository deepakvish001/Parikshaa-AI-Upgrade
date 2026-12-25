import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, rounds, m, n, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "ones":
    reg = [1] * n
elif kind == "bells":
    reg = [0 if rng.randint(1, 3) > 1 else rng.randint(1, cap) for _ in range(n)]
elif kind == "full":
    reg = [cap] * n
elif kind == "small":
    reg = [rng.randint(1, min(cap, 9)) for _ in range(n)]
else:
    reg = [rng.randint(0, cap) for _ in range(n)]
if not any(reg):
    reg[-1] = 1
print(cap, rounds, m, n)
print(*reg)
