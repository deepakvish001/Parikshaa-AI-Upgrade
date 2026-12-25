import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    v = arr(n, 0, 12)
elif kind == "tiny":
    v = arr(n, 0, 3)
elif kind == "equal":
    x = rng.randint(1, 100)
    v = [x] * n
elif kind == "two":
    v = [rng.choice([1, 100]) for _ in range(n)]
elif kind == "rising":
    v = sorted(arr(n, 0, 1000))
elif kind == "falling":
    v = sorted(arr(n, 0, 1000), reverse=True)
elif kind == "doubling":
    v = [min(10**9, (1 << min(i, 30)) + rng.randint(0, 3)) for i in range(n)]
elif kind == "zeros":
    v = [rng.choice([0, 0, rng.randint(1, 1000)]) for _ in range(n)]
elif kind == "random":
    v = arr(n, 0, 10**9)
elif kind == "max":
    v = [10**9] * n
elif kind == "saw":
    v = [10**9 if i % 3 == 0 else rng.randint(4 * 10**8, 6 * 10**8) for i in range(n)]
elif kind == "spikes":
    v = [10**9 if rng.random() < 0.3 else rng.randint(0, 50) for _ in range(n)]
elif kind == "near":
    v = arr(n, 10**9 - 1000, 10**9)
print(n)
print(*v)
