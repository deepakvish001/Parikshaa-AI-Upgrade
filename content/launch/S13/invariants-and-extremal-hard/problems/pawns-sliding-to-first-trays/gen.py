import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s, kind = A[1:4]
if kind == "ends":
    c = [rng.choice([0, s]) for _ in range(n)]
elif kind == "right":
    # everything sits at the right end
    h = rng.randint(n // 3, max(1, n // 2))
    c = [0] * (n - h) + [s] * h
elif kind == "packed":
    # nearly at rest: a long full part first, so far walks cost nothing
    h = rng.randint(n // 2, n - 1)
    c = [s] * h + [rng.choice([0, 0, 1, s, rng.randint(0, s)]) for _ in range(n - h)]
    if n > 3:
        c[rng.randint(h // 2, h - 1)] -= 1
elif kind == "few":
    c = [0] * n
    for _ in range(max(1, n // 6)):
        c[rng.randrange(n)] = rng.randint(1, min(s, 3))
elif kind == "holes":
    c = [s] * n
    for _ in range(max(1, n // 6)):
        c[rng.randrange(n)] = s - rng.randint(1, min(s, 3))
elif kind == "waves":
    c, x = [], s
    while len(c) < n:
        c += [x] * rng.randint(1, max(1, n // 4))
        x = s - x
    c = c[:n]
elif kind == "steps":
    c = sorted(rng.randint(0, s) for _ in range(n))
elif kind == "loners":
    # single pawns far apart, then a full block at the end
    c = [1 if i % 3 == 0 else 0 for i in range(n)]
    for i in range(n - n // 5, n):
        c[i] = s
else:
    c = [rng.randint(0, s) for _ in range(n)]
print(n, s)
print(*c)
