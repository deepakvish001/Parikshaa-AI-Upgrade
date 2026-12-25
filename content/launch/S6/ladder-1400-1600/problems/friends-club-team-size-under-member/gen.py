import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, mode = A[1], A[2], A[3]
if mode in ("cut", "lone", "path", "wide"):
    # anti modes: n next to a full level, members near the one with a single child, the ancestors of the
    # last member, and members past the 32-bit range
    if mode == "cut":
        n = (1 << rng.randint(20, 49)) + rng.choice([-2, -1, 0, 1])
    elif mode == "lone":
        n = n - rng.randint(0, 1000) * 2
    elif mode == "path":
        n = n - rng.randint(0, 10 ** 9)
    print(n, q)
    ask = []
    while len(ask) < q:
        s = rng.randint(0, n.bit_length() - 1)
        if mode == "cut":
            k = rng.randint(1, 63)
        elif mode == "lone":
            k = n // 2 + rng.randint(-2, 2) if rng.random() < 0.5 else (n >> s) // 2
        elif mode == "path":
            k = (n >> s) + rng.choice([-1, 0, 0, 1])
        else:
            k = rng.choice([(1 << 31) + rng.randint(-5, 5), (1 << 32) + rng.randint(-5, 5), rng.randint(1, 8)])
        ask.append(max(1, min(n, k)))
    print(*ask)
    sys.exit()
if mode == "big":
    n = n - rng.randint(0, 1000)
print(n, q)
if mode == "top":
    print(*[rng.randint(1, min(n, 30)) for _ in range(q)])
elif mode == "big":
    print(*[rng.randint(1, min(n, 10 ** rng.randint(0, 15))) for _ in range(q)])
else:
    print(*[rng.randint(1, n) for _ in range(q)])
