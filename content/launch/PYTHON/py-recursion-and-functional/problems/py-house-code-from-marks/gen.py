import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
bonus = 0 if kind == "nobonus" else rng.randint(30, 100) if kind == "cap" else rng.randint(0, 20)
cut = 100 if kind == "high" else 0 if kind == "low" else rng.randint(0, 100)
marks = [rng.randint(0, 40) if kind == "high" else rng.randint(0, 100) for _ in range(n)]
if kind == "high":
    bonus = rng.randint(0, 10)
if kind == "near":
    marks = [max(0, min(100, cut - bonus + rng.randint(-2, 2))) for _ in range(n)]
print(n, bonus, cut)
print(*marks)
