import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed c n span top fast [mode]
# mode "return": one counter of speed 1; each customer comes after it is free again.
# mode "exact":  one faster counter; each customer comes the second it finishes.
# mode "tie":    equal speeds, all come at 0, one item each, many counters tie as busiest.
# mode "short":  all come at 0 and the last customer has one item, so it is not last to finish.
c, n, span, top, fast = A[1], A[2], A[3], A[4], A[5]
mode = A[6] if len(A) > 6 else "random"
if mode in ("return", "exact"):
    best = 1 if mode == "return" else 3
    speed = [fast] * c
    speed[rng.randrange(c // 2, c)] = best
    customers, at = [], 0
    for _ in range(n):
        count = rng.randint(1, top)
        customers.append((at, count))
        at += count * best + (rng.randint(1, 5) if mode == "return" else 0)
elif mode == "tie":
    speed = [fast] * c
    customers = [(0, 1)] * n
else:
    speed = arr(c, max(1, fast // 2) if c > 1000 else 1, fast)
    times = sorted(arr(n, 0, span))
    customers = [(t, rng.randint(max(1, top // 2) if n > 1000 else 1, top)) for t in times]
    if mode == "short":
        customers[-1] = (customers[-1][0], 1)
print(c, n)
print(*speed)
for t, count in customers:
    print(t, count)
