import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, w, kind = A[1], A[2], A[3]
w = max(1, min(w, n))
if kind == "equal":
    x, y = rng.randint(1, 500), rng.randint(1, 500)
    s, c = [x] * n, [y] * n
elif kind == "tiny":
    s, c = arr(n, 1, 3), arr(n, 1, 3)
elif kind == "star":
    s, c = arr(n, 1, 20), arr(n, 400, 500)
    for i in rng.sample(range(n), max(1, n // 1000)):
        s[i], c[i] = 500, 1
elif kind == "max":
    s, c = [500] * n, [500] * n
    for i in range(0, n, 7):
        s[i] = 499
elif kind == "cheapbad":
    s = [rng.choice([1, 500]) for _ in range(n)]
    c = [1 if v == 1 else 500 for v in s]
elif kind == "close":
    c = arr(n, 450, 500)
    s = [max(1, min(500, v + rng.randint(-2, 2))) for v in c]
elif kind == "slope":
    s = [1 + i * 499 // n for i in range(n)]
    c = [500 - i * 499 // n for i in range(n)]
else:
    s, c = arr(n, 1, 500), arr(n, 1, 500)
print(n, w)
print(*s)
print(*c)
