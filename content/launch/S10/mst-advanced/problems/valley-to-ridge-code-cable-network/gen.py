import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, q, mode, top = A[1], A[2], A[3], A[4]
x = [rng.randint(0, top) for _ in range(p)]
y = [rng.randint(0, top) for _ in range(q)]
if mode == "same":
    x = [top] * p
    y = [top] * q
elif mode == "opposite":
    x = [rng.randint(0, min(top, 1023)) for _ in range(p)]
    y = [(1 << 29) + rng.randint(0, min(top, 1023)) for _ in range(q)]
elif mode == "comple":
    y = [(2**30 - 1) ^ rng.choice(x) for _ in range(q)]
elif mode == "equalsets":
    y = [rng.choice(x) for _ in range(q)]
elif mode == "few":
    pool = [rng.randint(0, top) for _ in range(3)]
    x = [rng.choice(pool) for _ in range(p)]
    y = [rng.choice(pool) for _ in range(q)]
elif mode == "clusters":
    heads = [rng.randrange(0, 1 << 20) << 10 for _ in range(40)]
    x = [rng.choice(heads) + rng.randrange(1024) for _ in range(p)]
    y = [rng.choice(heads) + rng.randrange(1024) for _ in range(q)]
elif mode == "bits":
    x = [(1 << rng.randrange(30)) for _ in range(p)]
    y = [(1 << rng.randrange(30)) for _ in range(q)]
elif mode == "line":
    x = list(range(0, 2 * p, 2))
    y = list(range(1, 2 * q, 2))
    rng.shuffle(x)
    rng.shuffle(y)
elif mode == "split":
    x = [rng.randrange(1 << 28) for _ in range(p)]
    y = [(1 << 29) + rng.randrange(1 << 28) if i else rng.randrange(1 << 28) for i in range(q)]
print(p, q)
print(*x)
print(*y)
