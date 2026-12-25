import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, kind = A[1], A[2], A[3]
def cube():
    return [rng.randrange(1, 9) for _ in range(3)]
if kind == "random":
    b = [[rng.randrange(1, 1001) for _ in range(3)] for _ in range(n)]
elif kind == "tiny":
    b = [[rng.randrange(1, 5) for _ in range(3)] for _ in range(n)]
elif kind == "small":
    b = [cube() for _ in range(n)]
elif kind == "chain":
    b = []
    for i in range(n):
        s = [i + 1, i + 2, i + 3]
        rng.shuffle(s)
        b.append(s)
elif kind == "same":
    b = [[7, 7, 7] for _ in range(n)]
elif kind == "flat":
    b = []
    for i in range(n):
        s = [i + 1, 1000 - i, 500]
        rng.shuffle(s)
        b.append(s)
elif kind == "layers":
    b = []
    for i in range(n):
        base = 10 * rng.randrange(1, 6)
        s = [base + rng.randrange(0, 4) for _ in range(3)]
        b.append(s)
else:
    b = []
    for i in range(n):
        x = rng.randrange(1, 300)
        s = [x, x + rng.randrange(0, 60), x + rng.randrange(0, 700)]
        rng.shuffle(s)
        b.append(s)
rng.shuffle(b)
print(n, c)
for s in b:
    print(*s)
