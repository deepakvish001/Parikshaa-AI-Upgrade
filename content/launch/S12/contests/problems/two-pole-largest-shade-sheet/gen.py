import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, V, X = A[1], A[2], A[3], A[4]
x = sorted(rng.sample(range(X + 1), n))
half = n // 2
if kind == "equal":
    h = [V] * n
elif kind == "inc":
    h = sorted(rng.randint(1, V) for _ in range(n))
elif kind == "dec":
    h = sorted((rng.randint(1, V) for _ in range(n)), reverse=True)
elif kind == "mountain":
    h = sorted(rng.randint(1, V) for _ in range(half)) + sorted((rng.randint(1, V) for _ in range(n - half)), reverse=True)
elif kind == "valley":
    h = sorted((rng.randint(1, V) for _ in range(half)), reverse=True) + sorted(rng.randint(1, V) for _ in range(n - half))
elif kind == "two":
    h = [rng.choice([1, V]) for _ in range(n)]
elif kind == "spikes":
    h = [rng.randint(1, max(1, V // 100)) for _ in range(n)]
    for _ in range(rng.randint(2, 4)):
        h[rng.randrange(n)] = rng.randint(V // 2 + 1, V)
elif kind == "dome":
    # steeply rising then steeply falling, so the best pair sits well inside
    peak = (n - 1) / 2
    h = [max(1, int(V * (1 - ((i - peak) / (peak + 1)) ** 2) ** 0.5) - rng.randint(0, 3)) for i in range(n)]
    x = [X // 2 - X // 4 + i * (X // (4 * n)) for i in range(n)]
    x[0], x[-1] = 0, X
    h[0] = h[-1] = 1
else:
    h = [rng.randint(1, V) for _ in range(n)]
print(n)
print(*x)
print(*h)
