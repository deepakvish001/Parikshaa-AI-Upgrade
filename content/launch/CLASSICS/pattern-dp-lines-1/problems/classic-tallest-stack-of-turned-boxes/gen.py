import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
def one(hi):
    return [rng.randint(1, hi), rng.randint(1, hi), rng.randint(1, hi)]
if kind == "tiny":
    b = [one(3) for _ in range(n)]
elif kind == "small":
    b = [one(8) for _ in range(n)]
elif kind == "random":
    b = [one(top) for _ in range(n)]
elif kind == "equal":
    s = one(9)
    b = [rng.sample(s, 3) for _ in range(n)]
elif kind == "cubes":
    b = [[v, v, v] for v in [rng.randint(1, 20) for _ in range(n)]]
elif kind == "chain":
    b = [[i, i + 1, i + 2] for i in range(1, n + 1)]
    rng.shuffle(b)
elif kind == "same_long":
    b = [rng.sample([9, rng.randint(1, 9), rng.randint(1, 9)], 3) for _ in range(n)]
elif kind == "cross":
    b = [rng.sample([i + 1, n - i + 1, n + 5], 3) for i in range(n)]
elif kind == "poles":
    b = [rng.sample([rng.randint(1, 4), rng.randint(1, 4), rng.randint(top // 2, top)], 3) for _ in range(n)]
elif kind == "huge":
    b = [[top, top, top] for _ in range(n)]
else:
    b = [rng.sample([top - rng.randint(0, 3), top - rng.randint(0, 3), top - rng.randint(0, 3)], 3) for _ in range(n)]
print(len(b))
for row in b:
    print(*row)
