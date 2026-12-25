import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, mode = A[1], A[2], A[3]
lab = perm(n)
E = []
if kind == "path":
    E = [(i - 1, i) for i in range(1, n)]
elif kind == "star":
    E = [(0, i) for i in range(1, n)]
elif kind == "binary":
    E = [((i - 1) // 2, i) for i in range(1, n)]
elif kind == "comb":
    h = max(1, n // 2)
    E = [(i - 1 if i < h else i - h, i) for i in range(1, n)]
elif kind == "halves":
    step = 1
    while step < n:
        E += [(i, i + step) for i in range(0, n - step, 2 * step)]
        step *= 2
else:
    E = [(rng.randrange(i), i) for i in range(1, n)]
top = 10**5
if mode == "same":
    B = [top] * n
    C = [0] * (n - 1)
elif mode == "tiny":
    B = [rng.randint(1, 4) for _ in range(n)]
    C = [rng.randint(0, 3) for _ in range(n - 1)]
elif mode == "wide":
    B = [rng.randint(1, top) for _ in range(n)]
    C = [rng.randint(0, top) for _ in range(n - 1)]
elif mode == "all":
    B = [rng.choice([1, top]) for _ in range(n)]
    C = [top] * (n - 1)
elif mode == "order":
    B = [rng.randint(1, min(top, n)) for _ in range(n)]
    C = sorted((rng.randint(0, min(top, n)) for _ in range(n - 1)), reverse=True)
elif mode == "weak":
    B = [rng.randint(1, top) for _ in range(n)]
    C = [rng.choice([0, top]) for _ in range(n - 1)]
else:
    B = [rng.randint(1, 20) for _ in range(n)]
    C = [rng.randint(0, 15) for _ in range(n - 1)]
print(n)
print(*B)
out = []
for (a, b), c in zip(E, C):
    u, v = lab[a], lab[b]
    if rng.random() < 0.5:
        u, v = v, u
    out.append((u, v, c))
rng.shuffle(out)
for e in out:
    print(*e)
