import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 20 if n <= 100 else 10**7
boats = [(rng.randint(0, V), rng.randint(0, V)) for _ in range(n)]
score, gain, place = rng.randint(0, V), rng.randint(0, max(1, V // 5)), rng.randint(1, n + 1)
if kind == "nogain":
    gain, place = 0, rng.randint(1, max(1, n // 2))
elif kind == "climb":
    score, gain, place = 0, max(1, V // (2 * n)), 1
    boats = [(rng.randint(V // 4, V // 2), rng.randint(0, 2)) for _ in range(n)]
elif kind == "nodrop":
    boats = [(a, 0) for a, _ in boats]
    place = rng.randint(1, 2)
elif kind == "same":
    m, d = rng.randint(V // 2, V), rng.randint(0, V)
    boats = [(m, d)] * n
    score = rng.randint(0, m)
elif kind == "tight":
    score = V // 2
    gain = rng.randint(0, 2)
    boats = [(score + rng.randint(0, 6), rng.randint(0, 6)) for _ in range(n)]
    place = rng.randint(1, max(1, n // 3))
print(n, score, gain, place)
for a, b in boats:
    print(a, b)
