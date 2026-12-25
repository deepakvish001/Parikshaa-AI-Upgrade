import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, life, q, kind = A[1], A[2], A[3], A[4]
words = ["a", "b", "ab", "ba", "aa"]
if kind == "many":
    words = ["".join(rng.choice("abcdef") for _ in range(rng.randint(1, 4))) for _ in range(60)]
if kind == "wide":
    words = ["".join(rng.choice("abcdefgh") for _ in range(6)) for _ in range(60)]
if kind == "tiny":
    words = ["a", "b"]
print(cap, life, q)
values = [-1, 0, 0, 1, 2, 3, 7]
for _ in range(q):
    r = rng.random()
    a, b = rng.choice(words), rng.choice(words)
    if r < (0.3 if q <= 100 else 0.15):
        print("s", a, b, rng.choice(values))
    elif r < (0.45 if q <= 100 else 0.2):
        print("t", rng.randint(0, max(1, life // 2)))
    else:
        print("g", a, b)
