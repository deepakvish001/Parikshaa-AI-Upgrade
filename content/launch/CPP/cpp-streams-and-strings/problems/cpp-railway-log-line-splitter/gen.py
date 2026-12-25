import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    train = str(rng.randint(10000, 99999))
    words = ["".join(rng.choice("abcdKLMN") for _ in range(rng.randint(1, 6))) for _ in range(rng.randint(1, 3))]
    station = " ".join(words)
    if kind == "word":
        station = words[0]
    k = rng.randint(0, 5)
    if kind == "empty":
        k = 0 if rng.random() < 0.6 else 1
    if kind in ("max", "gaps"):
        k = 50
    vals = [1000 if kind == "max" else rng.randint(-100, 1000 if rng.random() < 0.2 else 20) for _ in range(k)]
    gap = (lambda: " " * rng.randint(1, 3)) if kind in ("gaps", "mix") else (lambda: " ")
    rest = "".join((gap() if i else "") + str(v) for i, v in enumerate(vals))
    print(train + "," + station + "," + rest)
