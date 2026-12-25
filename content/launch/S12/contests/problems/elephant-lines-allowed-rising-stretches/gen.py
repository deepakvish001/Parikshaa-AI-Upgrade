import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = [x for x in range(1, n + 1) if rng.random() < 0.5]
elif kind == "all":
    s = list(range(1, n + 1))
elif kind == "evens":
    s = list(range(2, n + 1, 2))
elif kind == "odds":
    s = list(range(1, n + 1, 2))
elif kind == "whole":
    s = [n]
elif kind == "one":
    s = [1]
elif kind == "pairs":
    s = [2]
elif kind == "long":
    s = list(range(2, n + 1))
elif kind == "upto":
    s = list(range(1, rng.randint(1, n) + 1))
elif kind == "gap":
    s = sorted({1, 3, 4, max(1, n // 2), n})
elif kind == "thirds":
    s = list(range(3, n + 1, 3))
elif kind == "large":
    s = list(range(n // 2, n + 1))
elif kind == "sparse":
    s = sorted(rng.sample(range(1, n + 1), min(n, rng.randint(2, 4))))
elif kind == "butone":
    skip = rng.randint(1, n)
    s = [x for x in range(1, n + 1) if x != skip]
s = [x for x in s if 1 <= x <= n] or [n]
rng.shuffle(s)
print(n, len(s))
print(*s)
