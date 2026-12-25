"""Args: seed n d L top [mode]
mode: mix (random sizes up to top, the default), giant (one video of size top, the rest at most 10).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, L, top = A[1], A[2], A[3], A[4]
print(n, d, L)
mode = A[5] if len(A) > 5 else "mix"
if mode == "giant":
    # one huge video among tiny ones, so the answer is its size
    size = arr(n, 1, 10)
    size[rng.randrange(n)] = top
    print(*size)
else:
    print(*arr(n, max(1, top // 2) if n > 1000 else 1, top))
