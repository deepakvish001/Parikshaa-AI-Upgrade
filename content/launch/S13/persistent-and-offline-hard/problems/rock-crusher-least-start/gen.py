import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
if kind == "double":
    # each rock is about as hard as all softer ones together: the crusher gets stuck at every bit
    base = []
    s = 0
    while s < top and len(base) < n:
        x = min(top, s + rng.randint(1, max(1, s // 6 + 1)))
        base.append(x)
        s += x
    h = [base[i % len(base)] if i < len(base) or rng.random() < 0.02 else rng.randint(1, 3) for i in range(n)]
    rng.shuffle(h)
elif kind == "powers":
    bits = max(1, top.bit_length() - 1)
    h = [min(top, (1 << rng.randint(0, bits)) + rng.choice((-1, 0, 0, 1))) for _ in range(n)]
    h = [max(1, x) for x in h]
elif kind == "equal":
    h = [top] * n
elif kind == "bits":
    h = [min(top, int(2 ** (rng.random() * top.bit_length()))) for _ in range(n)]
elif kind == "big":
    # softer rocks with a huge sum, and a few of the hardest group
    h = [rng.randint(top // 4, top // 2 - 1) if rng.random() < 0.999 else rng.randint(top * 3 // 4, top) for _ in range(n)]
elif kind == "sorted":
    h = sorted(rng.randint(1, top) for _ in range(n))
else:
    h = [rng.randint(1, top) for _ in range(n)]
print(n, q)
print(*h)
for _ in range(q):
    p = rng.random()
    if n > 500 and p < 0.45:
        l, r = rng.randint(1, n // 10), n - rng.randint(0, n // 10)
    elif n > 500 and p < 0.9:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 50))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
