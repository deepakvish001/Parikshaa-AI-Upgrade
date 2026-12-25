import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
V = A[4]
if kind == "random":
    h = arr(n, 0, V)
elif kind == "equal":
    h = [rng.randint(0, V)] * n
elif kind == "rising":
    h = sorted(arr(n, 0, V))
elif kind == "falling":
    h = sorted(arr(n, 0, V), reverse=True)
elif kind == "zigzag":
    h = [V if i % 2 == 0 else 0 for i in range(n)]
elif kind == "two":
    h = [rng.choice([0, V]) for _ in range(n)]
elif kind == "cliff":
    h = [V] * (n // 2) + [0] * (n - n // 2)
else:
    h = [(i * 7919) % (V + 1) for i in range(n)]
print(n, q)
print(*h)
for j in range(q):
    pick = rng.randrange(5)
    k = rng.randint(1, n)
    if pick == 0:
        k = 1
    elif pick == 1:
        k = n
    x = rng.randint(0, V)
    if pick == 2:
        x = 0
    elif pick == 3:
        x = V
    elif pick == 4:
        x = h[k - 1]
    print(k, x)
