import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, style = A[1], A[2], A[3], A[4]
print(n, q)
bill = arr(n, max(1, top // 2) if style == "far" else 1, top)
print(*bill)
s = sum(bill)
if style == "far":
    print(*[rng.randint(s * 3 // 4, s) for _ in range(q)])
else:
    pre = []
    t = 0
    for b in bill:
        t += b
        pre.append(t)
    print(*[rng.choice(pre) + rng.choice([-1, 0, 0, 1]) or 1 for _ in range(q)])
