import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind == "zero":
    r = 0
elif kind in ("wide", "quiet", "solid"):
    r = rng.randint(n // 2, n)
elif kind in ("comb", "holes"):
    r = 2 if n < 50 else 1000
else:
    r = rng.randint(1, max(1, min(n, 4 if n < 50 else 300)))
density = {"dense": 0.5, "rare": 0.05, "wide": 0.0002 if n > 50 else 0.2, "solid": 0.3}.get(kind, rng.choice([0.1, 0.25, 0.5]))
metal = [rng.random() < density for _ in range(n)]
if kind == "quiet":
    metal = [False] * n
if kind in ("solid", "holes"):
    metal = [i % (r + 1) == 0 for i in range(n)]
beep = ["0"] * n
far = -1
for i in range(n):
    if metal[i]:
        for j in range(max(far + 1, i - r), min(n, i + r + 1)):
            beep[j] = "1"
        far = max(far, min(n, i + r + 1) - 1)
share = {"holes": 0.9, "dense": 0.3, "solid": 0.0}.get(kind, rng.choice([0.1, 0.4, 0.7]))
opened = ["1" if not metal[i] and rng.random() < share else "0" for i in range(n)]
if kind == "broken":
    k = rng.randrange(n)
    beep[k] = "1" if beep[k] == "0" else "0"
if kind == "lies":
    opened = ["1" if rng.random() < 0.3 else "0" for i in range(n)]
if kind == "any":
    beep = [rng.choice("01") for _ in range(n)]
if kind == "comb":
    beep = ["1"] * n
    opened = ["0" if i % r == 0 else "1" for i in range(n)]
print(n, r)
print("".join(beep))
print("".join(opened))
