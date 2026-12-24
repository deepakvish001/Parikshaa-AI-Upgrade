import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, style = A[1], A[2], A[3]
who = A[4]
if style == 1:
    q = min(q, n // 2)
print(n, q)
for k in range(q):
    if style == 1:
        l = r = 2 * k + 1
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        if style == 2:
            r = min(n, l + rng.randrange(20))
        l, r = min(l, r), max(l, r)
    print(l, r, rng.randint(1, who))
