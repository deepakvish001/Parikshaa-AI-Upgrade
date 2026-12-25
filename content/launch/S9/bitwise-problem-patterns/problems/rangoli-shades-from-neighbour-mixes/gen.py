import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = n - 1
def walk(values):
    return [values[i] ^ values[i + 1] for i in range(len(values) - 1)]
if kind == "tiny":
    d = arr(m, 0, 3)
elif kind == "small":
    d = arr(m, 0, 31)
elif kind == "zero":
    d = [0] * m
elif kind == "flip":
    d = [7] * m
elif kind == "half":
    v = rng.randint(1, 15)
    row = [0] * (n // 2) + [v] * (n - n // 2)
    rng.shuffle(row)
    d = walk(row)
elif kind == "near":
    v = rng.randint(1, 15)
    row = [0] * (n // 2 + 1) + [v] * (n - n // 2 - 1)
    rng.shuffle(row)
    d = walk(row)
elif kind == "majority":
    row = [rng.randint(8, 15) for _ in range(n)]
    d = walk(row)
elif kind == "big":
    d = arr(m, 0, 10**9)
elif kind == "allone":
    d = walk([0 if i % 3 == 0 else 536870911 for i in range(n)])
elif kind == "bighalf":
    row = [0, 536870911] * (n // 2) + [0] * (n % 2)
    rng.shuffle(row)
    d = walk(row)
else:
    d = walk([rng.randint(400000000, 536870911) for _ in range(n)])
print(n)
if n > 1:
    print(*d)
