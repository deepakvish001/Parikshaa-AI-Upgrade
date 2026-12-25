import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mb, mr = A[1], A[2]
balls = rng.randint(max(1, mb // 2), mb)
runs = rng.randint(1, mr)
if A[0] >= 40:
    balls, runs = mb, mr


def five():
    cut = sorted(rng.randint(0, 100) for _ in range(4))
    pts = [0] + cut + [100]
    out = [pts[i + 1] - pts[i] for i in range(5)]
    if A[0] >= 40:
        out = [30 + rng.randint(0, 5), 30, 25, 0, 0]
        out[4] = rng.randint(0, 1)
        out[3] = 100 - sum(out)
    return out


print(balls, runs)
print(*five())
print(*five())
