import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = int(A[2])
if kind == "any":
    a, b = rng.randint(0, M), rng.randint(0, M)
elif kind == "equal":
    a = b = rng.randint(1, M)
elif kind == "moreup":
    b = rng.randint(0, M // 2)
    a = rng.randint(b + 2 if b + 2 <= M else M, M)
elif kind == "moredown":
    a = rng.randint(0, M // 2)
    b = rng.randint(a, M)
elif kind == "noup":
    a, b = 0, rng.randint(1, M)
elif kind == "nodown":
    a, b = rng.randint(1, M), 0
else:
    a, b = M, M
print(a, b)
