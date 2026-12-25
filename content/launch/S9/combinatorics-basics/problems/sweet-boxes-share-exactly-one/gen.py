import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def box(lo, hi):
    return rng.sample(range(lo, hi + 1), 3)
if kind == "tiny":
    b = [box(1, 4) for _ in range(n)]
elif kind == "small":
    b = [box(1, 6) for _ in range(n)]
elif kind == "same":
    one = box(1, 100000)
    b = [rng.sample(one, 3) for _ in range(n)]
elif kind == "star":
    top = 100000
    b = []
    for i in range(n):
        x, y = (2 + 2 * i, 3 + 2 * i) if 3 + 2 * n <= top else rng.sample(range(2, top + 1), 2)
        row = [1, x, y]
        rng.shuffle(row)
        b.append(row)
elif kind == "couple":
    b = [rng.sample([1, 2, rng.randint(3, 100000)], 3) for _ in range(n)]
elif kind == "apart":
    b = [[3 * i + 1, 3 * i + 2, 3 * i + 3] for i in range(n)] if 3 * n <= 100000 else [box(1, 100000) for _ in range(n)]
elif kind == "top":
    b = [box(99990, 100000) for _ in range(n)]
elif kind == "mid":
    b = [box(1, 50) for _ in range(n)]
else:
    b = [box(1, 100000) for _ in range(n)]
print(n)
for row in b:
    print(*row)
