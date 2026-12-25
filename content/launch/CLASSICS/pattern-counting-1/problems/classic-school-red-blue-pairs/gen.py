import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, asks, kind = A[1], A[2], A[3], A[4], A[5]
big = 10**9
lim = {"tiny": 3, "small": 8, "equal": 1, "big": big, "grow": big, "heavy": 5, "one": 6}[kind]
def pick():
    return big if kind == "grow" else rng.randint(1, lim)
red = [pick() for _ in range(n)]
blue = [pick() for _ in range(m)]
print(n, m, q)
print(*red)
print(*blue)
asks = min(asks, q)
kinds = [2] * asks + [1] * (q - asks)
rng.shuffle(kinds)
now = blue[:]
for c in kinds:
    if c == 1:
        i = 1 if kind == "one" else rng.randint(1, m)
        if kind == "grow":
            i = rng.randint(1, min(m, 3))
        v = pick() if kind != "big" else rng.randint(1, big)
        now[i - 1] += v
        print(1, i, v)
    else:
        if kind == "grow":
            t = rng.choice(red) + now[rng.randrange(min(m, 3))]
        elif rng.random() < 0.85:
            t = rng.choice(red) + now[rng.randrange(m)]
        elif rng.random() < 0.5:
            t = rng.choice(red) + blue[rng.randrange(m)]
        else:
            t = rng.randint(1, 2 * lim)
        print(2, t)
