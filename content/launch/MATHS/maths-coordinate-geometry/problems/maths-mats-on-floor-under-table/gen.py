import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
B = 10**9
def rect(lo, hi):
    x1, x2 = sorted(rng.sample(range(lo, hi + 1), 2))
    y1, y2 = sorted(rng.sample(range(lo, hi + 1), 2))
    return (x1, y1, x2, y2)
print(t)
for _ in range(t):
    if kind == "small":
        rs = [rect(-5, 5) for _ in range(3)]
    elif kind == "tiny":
        rs = [rect(0, 3) for _ in range(3)]
    elif kind == "same":
        r = rect(-3, 3)
        rs = [r, r, rect(-3, 3)]
    elif kind == "big":
        rs = [rect(-B, B) for _ in range(3)]
    elif kind == "huge":
        rs = [(-B, -B, B - rng.randint(0, 3), B), (-B + rng.randint(0, 3), -B, B, B), (-2, -2, 2, 2)]
    else:
        rs = [(-B, -B, -B + 5, -B + 7), (B - 4, B - 6, B, B), rect(-B, B)]
    for r in rs:
        print(*r)
