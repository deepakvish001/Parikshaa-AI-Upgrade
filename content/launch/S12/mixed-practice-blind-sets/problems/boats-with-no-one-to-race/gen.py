import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, D, kind, V = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    a = arr(n, 1, V)
elif kind == "same":
    a = [V] * n
elif kind == "sorted":
    a = sorted(arr(n, 1, V))
elif kind == "reversed":
    a = sorted(arr(n, 1, V), reverse=True)
elif kind == "two":
    a = [rng.choice([1, V]) for _ in range(n)]
elif kind == "spread":
    a = [1 + i * (D + 1) for i in range(n)]
    rng.shuffle(a)
elif kind == "mirror":
    half = [1 + i * (2 * D + 3) for i in range((n + 1) // 2)]
    a = (half + [x + D for x in half[::-1]])[:n]
else:
    a = []
    for i in range(n):
        a.append(rng.randint(1, V) if i % 2 else 1 + (i // 2) % 5 * (D + 1))
print(n, q, D)
print(*a)
wide = q > 100
for j in range(q):
    if kind in ("spread", "mirror", "same") or rng.random() < 0.3:
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(max(l, n - n // 10), n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
