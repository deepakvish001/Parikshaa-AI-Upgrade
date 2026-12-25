import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equal":
    marks = [rng.randint(-5, 5)] * n
elif kind == "up":
    marks = sorted(rng.sample(range(-10**6, 10**6), n))
elif kind == "down":
    marks = sorted(rng.sample(range(-10**6, 10**6), n), reverse=True)
elif kind == "two":
    marks = [rng.choice([1, 2]) for _ in range(n)]
elif kind == "pairs":
    marks = [i // 2 for i in range(n)]
elif kind == "triples":
    marks = [i // 3 - 500 for i in range(n)]
elif kind == "blocks":
    marks = [(i // 4) * 10 - (i % 4) for i in range(n)]
elif kind == "small":
    marks = arr(n, -3, 3)
elif kind == "noisy":
    marks = [i // 2 + rng.randint(0, 3) for i in range(n)]
else:
    marks = arr(n, -10**6, 10**6)
print(n)
print(*marks)
