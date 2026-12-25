import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = {"one": 1, "full": n, "half": max(1, n // 2)}.get(kind) or rng.randint(1, n)
if kind == "equal":
    v = rng.randint(1, 10)
    song, phrase = [v] * n, [v] * m
elif kind == "far":
    song, phrase = [10] * n, [1] * m
elif kind == "two":
    song = [rng.choice([1, 10]) for _ in range(n)]
    phrase = [rng.choice([1, 10]) for _ in range(m)]
elif kind == "rising":
    song = [1 + i * 10 // n for i in range(n)]
    phrase = [10 - i * 10 // m for i in range(m)]
elif kind == "tens":
    song, phrase = [10] * n, [rng.choice([9, 10]) for _ in range(m)]
else:
    song, phrase = arr(n, 1, 10), arr(m, 1, 10)
print(n, m)
print(*song)
print(*phrase)
