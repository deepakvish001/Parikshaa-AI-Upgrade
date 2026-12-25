import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[3]
n = A[1]
m = A[2]
heat = [rng.randint(1, 2) for _ in range(n)]
label = perm(n)
pairs = []
def dag(count):
    out = []
    if n < 2:
        return out
    for _ in range(count):
        i = rng.randrange(n - 1)
        j = rng.randrange(i + 1, min(n, i + 1 + rng.choice([2, 5, n])))
        out.append((i, j))
    return out
if kind == "dag":
    pairs = dag(m)
elif kind == "same":
    heat = [rng.randint(1, 2)] * n
    pairs = dag(m)
elif kind == "none":
    pairs = []
elif kind == "circle":
    pairs = dag(max(0, m - 3))
    if n < 2:
        pairs.append((0, 0))
    else:
        i = rng.randrange(n - 1)
        pairs += [(i, i + 1), (i + 1, i)]
elif kind == "path":
    pairs = [(i, i + 1) for i in range(n - 1)]
elif kind == "alt":
    first = rng.randint(1, 2)
    heat = [first if i % 2 == 0 else 3 - first for i in range(n)]
    pairs = [(i, i + 1) for i in range(n - 1)]
elif kind == "althigh":
    heat = [2 if i % 2 == 0 else 1 for i in range(n)]
    pairs = [(i, i + 1) for i in range(n - 1)] + [(i, i + 3) for i in range(0, n - 3, 3)]
elif kind == "longcircle":
    heat = [1 if i % 2 == 0 else 2 for i in range(n)]
    pairs = [(i, (i + 1) % n) for i in range(n)]
elif kind == "layers":
    pairs = []
    for i in range(n - 2):
        pairs.append((i, i + 2))
    heat = [1 if (i // 2) % 2 == 0 else 2 for i in range(n)]
elif kind == "star":
    pairs = [(0, i) for i in range(1, n)]
rng.shuffle(pairs)
pairs = pairs[:60000]
spot = [0] * n
for i in range(n):
    spot[label[i] - 1] = heat[i]
print(n, len(pairs))
print(*spot)
for i, j in pairs:
    print(label[i], label[j])
