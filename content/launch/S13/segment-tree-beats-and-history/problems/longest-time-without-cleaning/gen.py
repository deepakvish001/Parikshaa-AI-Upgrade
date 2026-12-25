import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, T, kind = A[1], A[2], A[3], A[4]
print(n, q)
digits = {"zero": "0", "nine": "9", "two": "18"}.get(kind, "0123456789")
print("".join(rng.choice(digits) for _ in range(n)))
if kind == "steps":             # every pause is a little longer than the one before
    clock, t = [], 0
    for i in range(q):
        t += 1 + i * T // (q * q)
        clock.append(t)
else:
    clock = sorted(rng.randint(0, T) for _ in range(q))
for i, t in enumerate(clock):
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("steps", "wide") and rng.random() < 0.7:
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    elif kind == "short":
        b = min(n, a + rng.randint(0, 3))
    elif kind == "late" and i < q // 2:
        a, b = i % n + 1, i % n + 1
    print(2 if i == q - 1 or rng.random() < 0.4 else 1, t, a, b)
