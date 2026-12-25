import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s, q, kind = A[1], A[2], A[3], A[4]
big = 10**9
if kind == "tiny":
    nums = rng.sample(range(1, max(21, n + 5)), n)
    top = max(20, n + 4)
elif kind == "ends":
    half = n // 2
    nums = list(range(1, half + 1)) + list(range(big - (n - half) + 1, big + 1))
    top = big
elif kind == "grid":
    step = big // max(1, n)
    nums = [1 + i * step for i in range(n)]
    top = big
else:
    nums = rng.sample(range(1, big + 1), n)
    top = big
rng.shuffle(nums)
print(n, s, q)
srt = sorted(nums)
for i, x in enumerate(nums):
    if kind == "pong":
        room = 1
    elif kind == "grid":
        room = 1 + (x % 2 if s == 2 else rng.randrange(s))
    else:
        room = rng.randint(1, s)
    print(room, x)
at = 1
for j in range(q):
    u, v = rng.sample(range(1, s + 1), 2)
    if kind == "pong":
        u, v = at, 3 - at
        at = v
        print(u, v, 1, big)
        continue
    r = rng.random()
    if r < 0.25:
        a, b = 1, top
    elif r < 0.45:
        a = b = rng.choice(srt)
    elif r < 0.75:
        a, b = sorted([rng.choice(srt), rng.choice(srt)])
    else:
        a, b = sorted([rng.randint(1, top), rng.randint(1, top)])
    if kind == "grid" and j % 50 > 2:
        a, b = sorted([rng.choice(srt), rng.choice(srt)])
    print(u, v, a, b)
