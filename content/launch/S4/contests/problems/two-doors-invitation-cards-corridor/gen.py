import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, kind = A[1], A[2], A[3]
if kind == "rand":
    p = arr(n, 0, L)
elif kind == "ends":
    w = max(0, L // 10)
    p = [rng.randint(0, w) if rng.random() < 0.5 else L - rng.randint(0, w) for _ in range(n)]
elif kind == "front":
    p = arr(n, 0, max(1, L // 4))
elif kind == "back":
    p = [L - x for x in arr(n, 0, max(1, L // 4))]
elif kind == "middle":
    lo = L * 2 // 5
    p = arr(n, lo, max(lo, L * 3 // 5))
elif kind == "same":
    p = [rng.randint(0, L)] * n
elif kind == "lopsided":
    few = max(1, n // 10)
    p = [rng.randint(0, L // 6) for _ in range(n - few)] + [rng.randint(L * 4 // 5, L) for _ in range(few)]
    rng.shuffle(p)
elif kind == "even":
    p = [i * L // max(1, n - 1) for i in range(n)]
    rng.shuffle(p)
elif kind == "doors":
    p = [rng.choice([0, L]) for _ in range(n)]
elif kind == "sorted":
    p = sorted(arr(n, 0, L))
elif kind == "reversed":
    p = sorted(arr(n, 0, L), reverse=True)
print(n, L)
print(*p)
