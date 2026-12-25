import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("big", "manyk", "mix"):
    n = min(n, 48000)
if kind == "tiny":
    k = rng.randint(2, 4); a = arr(n, 1, k); w = arr(k, 1, 9)
elif kind == "five":
    k = 5; a = arr(n, 1, 5); w = arr(k, 1, 20)
elif kind == "equal":
    k = 4; a = arr(n, 1, 4); w = [3] * k
elif kind == "one":
    k = 1; a = [1] * n; w = [rng.randint(1, 9)]
elif kind == "cycle":
    k = 3; a = [i % 3 + 1 for i in range(n)]; w = arr(3, 1, 9)
elif kind == "skew":
    k = 4; w = [rng.randint(30, 60), 1, 2, 1]; a = [rng.choice((1, 2, 3, 4, 2, 4)) for _ in range(n)]
elif kind == "home":
    k = 6; w = arr(k, 1, 30); a = [1 if i % 2 == 0 else rng.randint(2, 6) for i in range(n)]
elif kind == "big":
    k = n; a = arr(n, 1, k); w = [10**9] * k
elif kind == "manyk":
    k = n; a = arr(n, 1, k); w = arr(k, 1, 10**9)
elif kind == "mix":
    k = n; hot = arr(20, 1, k); a = [rng.choice(hot) if rng.random() < 0.8 else rng.randint(1, k) for _ in range(n)]; w = arr(k, 1, 10**9)
else:
    k = rng.randint(3, 8); a = arr(n, 1, k); w = arr(k, 1, 1000)
print(n, k)
print(*a)
print(*w)
