import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, bits, kind = A[1], A[2], A[3]
hi = (1 << bits) - 1
marks = arr(n, 0, hi)
if kind == "zeros":
    marks = [0 if rng.random() < 0.4 else x for x in marks]
elif kind == "few":
    base = arr(3, 0, hi)
    marks = [rng.choice(base) for _ in range(n)]
elif kind == "powers":
    marks = [1 << rng.randrange(bits) for _ in range(n)]
elif kind == "sorted":
    marks.sort()
elif kind == "reversed":
    marks.sort(reverse=True)
elif kind == "late":
    marks = [x & (hi >> 1) for x in marks]
    marks[-1] |= 1 << (bits - 1)
target = 0
for x in marks:
    if rng.random() < 0.5:
        target ^= x
if kind == "miss":
    marks = [x & (hi >> 1) for x in marks]
    target = 1 << (bits - 1)
elif kind == "zero":
    target = 0
elif kind == "late":
    target = marks[-1]
elif kind == "any":
    target = rng.randint(0, hi)
elif kind == "last":
    target = marks[-1]
print(n, target)
print(*marks)
