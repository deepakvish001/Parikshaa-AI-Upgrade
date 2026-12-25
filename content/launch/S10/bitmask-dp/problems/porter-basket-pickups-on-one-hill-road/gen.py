import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
up, down = rng.randint(1, 5), rng.randint(1, 5)
cap = rng.randint(4, 10)
start = rng.randint(0, 20)
if kind == "small":
    loads = [(rng.randint(0, 20), rng.randint(0, 20), rng.randint(1, cap)) for _ in range(k)]
elif kind == "light":
    cap = 1000
    loads = [(rng.randint(0, 20), rng.randint(0, 20), rng.randint(1, 3)) for _ in range(k)]
elif kind == "heavy":
    loads = [(rng.randint(0, 20), rng.randint(0, 20), rng.randint(cap // 2 + 1, cap)) for _ in range(k)]
elif kind == "pairs":
    cap = 10
    loads = [(rng.randint(0, 30), rng.randint(0, 30), rng.choice([3, 4, 6, 7])) for _ in range(k)]
elif kind == "uphill":
    up, down = rng.randint(5, 20), 1
    loads = []
    for _ in range(k):
        a = rng.randint(0, 40)
        loads.append((a, a + rng.randint(1, 20), rng.randint(1, cap // 2 + 1)))
elif kind == "same":
    loads = [(rng.choice([0, 10]), rng.choice([0, 10]), rng.randint(1, cap)) for _ in range(k)]
elif kind == "far":
    up, down = rng.randint(500, 1000), rng.randint(500, 1000)
    cap = 10**9
    start = 0
    loads = [(rng.choice([10**9, 10**9 - rng.randint(0, 1000)]), rng.randint(0, 1000), rng.randint(cap // 2 + 1, cap)) for _ in range(k)]
else:  # big random heights, weights that fit two or three at a time
    up, down = rng.randint(1, 1000), rng.randint(1, 1000)
    cap = 10**9
    start = rng.randint(0, 10**9)
    loads = [(rng.randint(0, 10**9), rng.randint(0, 10**9), rng.randint(cap // 4, cap // 2)) for _ in range(k)]
print(k, cap, start, up, down)
for a, b, w in loads:
    print(a, b, w)
