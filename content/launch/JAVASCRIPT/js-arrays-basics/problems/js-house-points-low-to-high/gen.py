import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    a = [rng.randint(0, 9) for _ in range(n)]
elif kind == "neg":
    a = [rng.randint(-30, -1) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(-5, 120)] * n
elif kind == "two":
    a = [rng.choice([9, 10]) for _ in range(n)]
elif kind in ("up", "down"):
    a = sorted((rng.randint(-200, 200) for _ in range(n)), reverse=kind == "down")
elif kind == "big":
    a = [rng.randint(-100000, 100000) for _ in range(n)]
else:
    a = [rng.randint(-120, 120) for _ in range(n)]
print(n)
print(*a)
