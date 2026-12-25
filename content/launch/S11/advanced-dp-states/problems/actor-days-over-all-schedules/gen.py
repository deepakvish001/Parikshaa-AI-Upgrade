import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    q = rng.randint(1, 8)
    density = rng.choice([0.0, 0.15, 0.4, 1.0])
    shape = "random"
else:
    n, q = A[2], A[3]
    shape = kind
    density = 0.08
label = list(range(1, n + 1))
rng.shuffle(label)
every = [(i, j) for i in range(n) for j in range(i + 1, n)]
if shape == "free":
    chosen = []
elif shape == "chain":
    chosen = [(i, i + 1) for i in range(n - 1)]
elif shape == "star":
    chosen = [(0, j) for j in range(1, n)]
elif shape == "two":
    chosen = [(i, i + 2) for i in range(n - 2)]
else:
    chosen = [e for e in every if rng.random() < density]
rng.shuffle(chosen)
print(n, len(chosen), q)
for i, j in chosen:
    print(label[i], label[j])
for _ in range(q):
    k = rng.randint(1, n) if rng.random() < 0.7 else rng.choice([1, n, min(2, n)])
    print(k, *rng.sample(range(1, n + 1), k))
