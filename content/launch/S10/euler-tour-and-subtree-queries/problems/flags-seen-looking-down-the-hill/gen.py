import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, shape, mode = A[1], A[2], A[3]
par = [0] * n
half = n // 2
for i in range(1, n):
    if shape == "path": par[i] = i - 1
    elif shape == "star": par[i] = 0
    elif shape == "binary": par[i] = (i - 1) // 2
    elif shape == "broom": par[i] = i - 1 if i < half else max(0, half - 1)
    elif shape == "comb": par[i] = i - 1 if i < half else rng.randrange(max(1, half))
    elif shape == "deep": par[i] = rng.randrange(max(0, i - 3), i)
    else: par[i] = rng.randrange(i)
top = 10**9
if mode == "rand": h = [rng.randint(1, top) for _ in range(n)]
elif mode == "small": h = [rng.randint(1, 4) for _ in range(n)]
elif mode == "two": h = [rng.choice([top - 1, top]) for _ in range(n)]
elif mode == "equal": h = [top] * n
elif mode == "inc": h = [top - n + i for i in range(n)]
elif mode == "dec": h = [top - i for i in range(n)]
elif mode == "trap": h = [top - 10**6 - i if i < half else top - rng.randrange(1000) for i in range(n)]
else: h = [max(1, n - i + rng.randint(-3, 3)) for i in range(n)]
lab = list(range(2, n + 1))
rng.shuffle(lab)
lab = [1] + lab
out = [0] * (n + 1)
hv = [0] * (n + 1)
for i in range(n):
    hv[lab[i]] = h[i]
    if i:
        out[lab[i]] = lab[par[i]]
print(n)
print(*out[2:])
print(*hv[1:])
