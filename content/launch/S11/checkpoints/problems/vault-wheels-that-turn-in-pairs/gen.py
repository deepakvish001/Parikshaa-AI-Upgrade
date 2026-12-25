import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def from_presses(x):
    return [(-(x[i] + x[i - 1])) % m for i in range(n)]
if kind == "solvable":
    d = from_presses([rng.randrange(m) for _ in range(n)])
elif kind == "small_presses":
    d = from_presses([rng.randrange(min(m, 3)) for _ in range(n)])
elif kind == "large_presses":
    d = from_presses([m - 1 - rng.randrange(min(m, 3)) for _ in range(n)])
elif kind == "broken":
    d = from_presses([rng.randrange(m) for _ in range(n)])
    at = rng.randrange(n)
    d[at] = (d[at] + 1) % m
elif kind == "shifted":
    # a cheap answer hidden behind a far first button
    far = rng.randrange(m)
    cheap = [rng.randrange(max(1, m // 100)) for _ in range(n)]
    d = from_presses([(c + (far if i % 2 == 0 else -far)) % m for i, c in enumerate(cheap)])
elif kind == "zero":
    d = [0] * n
elif kind == "max":
    d = [m - 1] * n
elif kind == "ones":
    d = [1] * n
elif kind == "spread":
    step = max(1, m // n)
    d = from_presses([(i // 2 * step) % m for i in range(n)])
else:
    d = [rng.randrange(m) for _ in range(n)]
print(n, m)
print(*d)
