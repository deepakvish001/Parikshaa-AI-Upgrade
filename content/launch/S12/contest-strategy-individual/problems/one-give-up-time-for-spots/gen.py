import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 12 if n <= 100 else 10**6
need = [rng.randint(1, V) for _ in range(n)]
limit = rng.randint(1, sum(need) + 2)
if kind == "all":
    limit = sum(need)
elif kind == "none":
    need = [t + V // 2 for t in need]
    limit = V // 2
elif kind == "traps":
    need = [V if rng.random() < 0.3 else rng.randint(1, max(1, V // 6)) for _ in range(n)]
    limit = max(1, n * V // 8)
elif kind == "twovalues":
    need = [rng.choice([max(1, V // 5), V]) for _ in range(n)]
    limit = rng.randint(1, max(1, sum(need)))
elif kind == "frontload":
    need = [V if i < n // 4 else rng.randint(1, max(1, V // 8)) for i in range(n)]
    limit = max(1, n * V // 5)
elif kind == "same":
    need = [need[0]] * n
    limit = rng.randint(1, need[0] * n)
elif kind == "distinct":
    need = [(i * 7919) % V + 1 for i in range(n)]
    limit = max(1, sum(need) * 2 // 3)
elif kind == "big":
    limit = 10**11
print(n, limit)
print(*need)
