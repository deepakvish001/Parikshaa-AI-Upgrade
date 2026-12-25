import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "dense"):
    top = 3 * n if kind == "small" else 8
    meets = []
    for _ in range(n):
        s = rng.randint(0, top)
        meets.append((s, s + rng.randint(1, 3)))
else:
    step = 1000000 // (n + 1)
    step = min(step, 19) if n < 100 else step
    meets = []
    at = 0
    for _ in range(n):
        length = rng.randint(2, max(2, step))
        length = min(length, step)
        meets.append((at, at + length))
        at += length if kind == "touch" or rng.random() < 0.5 else step
    if kind == "lateclash":
        s, e = meets[-2]
        meets[-1] = (e - 1, e + 5 if e + 5 <= 1000000 else e)
    elif kind == "samestart":
        k = n - 2
        s, e = meets[k]
        meets[k + 1] = (s, e - 1)
    elif kind == "inside":
        s, e = meets[n // 2]
        meets[n // 2 + 1] = (s + 1, s + 2) if e - s > 2 else (s, e)
    rng.shuffle(meets)
print(n)
for s, e in meets:
    print(s, e)
