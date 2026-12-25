import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big_w = A[3] if len(A) > 3 else 10**12
if kind == "equal":
    w = [big_w] * n
    B = rng.randint(1, 3) * big_w
    T = rng.choice([0, big_w, B])
    T = min(T, B)
elif kind == "wide":
    w = [rng.randint(1, big_w) for _ in range(n)]
    B = sum(w)
    T = rng.choice([B, B // 3, B // 50])
elif kind == "zero":
    half = [rng.randint(1, big_w) for _ in range(n // 2)]
    w = []
    for x in half:
        w += [x, x]
    if len(w) < n:
        w.append(rng.randint(1, big_w))
    B = max(w) * rng.randint(1, 2)
    T = 0
elif kind == "tight":
    w = [rng.randint(1, big_w) for _ in range(n)]
    B = max(w)
    T = rng.randint(0, B)
else:
    w = [rng.randint(1, big_w) for _ in range(n)]
    B = rng.randint(0, max(w) * 3)
    T = rng.randint(0, B)
B = min(B, 4 * 10**13)
T = min(T, B)
print(n, B, T)
print(*w)
