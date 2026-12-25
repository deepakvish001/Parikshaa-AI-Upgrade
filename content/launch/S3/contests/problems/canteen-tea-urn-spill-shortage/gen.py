import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    c = rng.randint(1, 6); s = rng.randint(0, c); add = arr(n, 0, 8); ask = arr(n, 0, 8)
elif kind == "exact":
    c = rng.randint(1, 5); s = rng.choice([0, c]); add = [rng.choice([0, c]) for _ in range(n)]; ask = [rng.choice([0, c, c + 1]) for _ in range(n)]
elif kind == "random":
    c = rng.randint(1, top); s = rng.randint(0, c); add = arr(n, 0, top); ask = arr(n, 0, top)
elif kind == "spill":
    c = rng.randint(1, 10); s = c; add = arr(n, top - 100, top); ask = [0] * n
elif kind == "miss":
    c = rng.randint(1, 10); s = 0; add = [0] * n; ask = arr(n, top - 100, top)
elif kind == "both":
    c = 1; s = 1; add = [top] * n; ask = [top] * n
elif kind == "full":
    c = top; s = top; add = [top] * n; ask = [1] * n
elif kind == "fits":
    c = top; s = top // 2; add = arr(n, 0, 5); ask = add[:]
else:
    c = rng.randint(5, 50); s = rng.randint(0, c); add = [rng.choice([0, 3 * c]) for _ in range(n)]; ask = [rng.choice([0, 2 * c, 1]) for _ in range(n)]
print(n, c, s)
print(*add)
print(*ask)
