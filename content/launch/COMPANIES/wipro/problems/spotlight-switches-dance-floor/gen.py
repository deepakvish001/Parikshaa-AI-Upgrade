import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, t, kind = A[1], A[2], A[3], A[4]
p = {"dark": 0.0, "lit": 1.0, "mixed": 0.5, "corner": 0.5, "edge": 0.3}[kind]
sr, sc = rng.randint(1, r), rng.randint(1, c)
if kind == "corner":
    sr, sc = rng.choice([1, r]), rng.choice([1, c])
if kind == "edge":
    sr = rng.choice([1, r])
print(r, c, t)
print(sr, sc, rng.choice(["NE", "NW", "SE", "SW"]))
for _ in range(r):
    print("".join("1" if rng.random() < p else "0" for _ in range(c)))
