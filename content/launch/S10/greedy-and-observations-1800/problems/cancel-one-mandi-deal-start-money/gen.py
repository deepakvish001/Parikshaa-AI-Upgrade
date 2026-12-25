import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 20 if A[0] < 100 else 10**9
deals = []
for i in range(n):
    need = rng.randint(0, top)
    gain = rng.randint(-need, top)
    if kind == "losses":
        gain = -rng.randint(0, need)
    elif kind == "gains":
        gain = rng.randint(0, top // 4)
    elif kind == "drain":
        need = rng.randint(0, top // 3)
        gain = -need
    elif kind == "same":
        need, gain = top // 2, -(top // 4)
    elif kind == "trap":
        need = rng.randint(1, max(1, top // n))
        gain = rng.randint(-need, need // 2)
        if i == 0:
            need, gain = top, rng.randint(0, top)
        if i == 1:
            need, gain = rng.randint(1, top), rng.randint(0, 3)
    elif kind == "tiny":
        need = rng.randint(0, 3)
        gain = rng.randint(-need, 2)
    elif kind == "big":
        need = top
        gain = -rng.randint(top - 5, top)
    deals.append((need, gain))
rng.shuffle(deals)
print(n)
for need, gain in deals:
    print(need, gain)
