# Args: seed n k w [mode]. Prints one test. k = 0 picks k at random in 1..n; w = -1 picks w at random.
# Modes: random (c and p in 0..10^9), small (c and p in 0..999: short lines for the biggest n),
#        ladder (c rises slowly and each profit unlocks a few more stalls; cheap stalls have small
#        profits, so "cheapest first" loses), tight (many stalls need exactly the money reached so far,
#        so c < w and c <= w differ), stuck (most stalls need far more than can ever be reached),
#        big (profits near 10^9: the money passes 2^31), chain (every stall needs exactly the money reached
#        after all the cheaper ones: one pass in profit order, or a strict c < w, stops early).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, w = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
B = 10**9
if mode == "small":
    if w < 0:
        w = rng.randint(0, 999)
    c = [rng.randint(0, 999) for _ in range(n)]
    p = [rng.randint(0, 999) for _ in range(n)]
elif mode == "ladder":
    if w < 0:
        w = rng.randint(0, 100)
    c = [min(B, rng.randint(0, 50) * (i + 1)) for i in range(n)]
    p = [min(B, rng.randint(0, 30) + (c[i] // 10)) for i in range(n)]
elif mode == "tight":
    if w < 0:
        w = rng.randint(1, 50)
    c, p = [], []
    money = w
    for i in range(n):
        gain = rng.randint(0, 20)
        c.append(min(B, money if rng.random() < 0.6 else rng.randint(0, money + 30)))
        p.append(gain)
        money += gain // 2
elif mode == "chain":
    if w < 0:
        w = rng.randint(1, 100)
    c, p = [], []
    money = w
    for i in range(n):
        gain = rng.randint(1, 2000)
        c.append(money)
        p.append(gain)
        money += gain
elif mode == "stuck":
    if w < 0:
        w = rng.randint(0, 1000)
    c = [rng.randint(w + 10**6, B) if rng.random() < 0.9 else rng.randint(0, w) for _ in range(n)]
    p = [rng.randint(0, 1000) for _ in range(n)]
elif mode == "big":
    if w < 0:
        w = rng.randint(0, B)
    c = [rng.randint(0, B) for _ in range(n)]
    p = [rng.randint(9 * 10**8, B) for _ in range(n)]
else:
    if w < 0:
        w = rng.randint(0, B)
    c = [rng.randint(0, B) for _ in range(n)]
    p = [rng.randint(0, B) for _ in range(n)]
idx = list(range(n))
rng.shuffle(idx)
print(n, k, w)
print(" ".join(str(c[i]) for i in idx))
print(" ".join(str(p[i]) for i in idx))
