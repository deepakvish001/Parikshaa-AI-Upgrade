import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
B = 10**9
if kind == "small":
    x = arr(n, -5, 5)
elif kind == "dups":
    v = [rng.randint(-6, 6) for _ in range(2)]
    x = [rng.choice(v) for _ in range(n)]
elif kind == "right":
    x = arr(n, 0, 9)
elif kind == "left":
    x = arr(n, -9, 0)
elif kind == "onefar":
    x = arr(n, -2, 2)
    x[rng.randrange(n)] = rng.choice([-1, 1]) * rng.randint(20, 40)
elif kind == "bothfar":
    x = arr(n, -3, 3)
    if n >= 2:
        x[0] = rng.randint(10, 20)
        x[1] = -rng.randint(10, 20)
elif kind == "mid":
    x = arr(n, -100, 100)
elif kind == "big":
    x = arr(n, -B, B)
elif kind == "ends":
    x = [rng.choice([-B, B]) for _ in range(n)]
elif kind == "biglong":
    x = arr(n, -1000, 1000)
    x[0] = B
    x[1] = B
    x[2] = -B
    x[3] = -B
    rng.shuffle(x)
elif kind == "bigright":
    x = arr(n, B - 1000, B)
else:
    x = [0] * n
rng.shuffle(x)
print(len(x))
print(*x)
