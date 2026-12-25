import random
import sys

# Args: seed m p kind. kind: mix (p percent stations), one (stations only), zeros (empty maps
# only), tiny (one-station maps), rchain (one right path), close (long left path, then zeros).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, p = A[1], A[2]
kind = A[3]
if kind == "one":
    out = [rng.randint(1, 1000) for _ in range(m)]
elif kind == "zeros":
    out = [0] * m
elif kind == "tiny":
    out = [rng.randint(1, 1000) if i % 3 == 0 else 0 for i in range(m)]
elif kind == "rchain":
    out = [rng.randint(1, 1000) if i % 2 == 0 else 0 for i in range(m)]
elif kind == "close":
    k = (m - 1) // 2
    out = [rng.randint(1, 1000) for _ in range(k)] + [0] * (m - k)
else:
    out = [rng.randint(1, 1000) if rng.randrange(100) < p else 0 for _ in range(m)]
print(m)
print(*out)
