# Args: seed n mode. Prints one test: "n k", then n balances on 1 line.
# Modes:
#   small   - balances from -10 to 10, k from 0 to 5 (the brute checks these)
#   random  - balances anywhere in -2*10^9..2*10^9, k picked from a real difference
#   dense   - balances in a narrow band, k small: many pairs
#   same    - every balance equal and k = 0: n(n-1)/2 pairs, past 2^31 for big n
#   zero    - k = 0 with many repeats
#   wrap    - balances near 2*10^9 and k >= 1.5*10^9: x + k passes 2^31, and the value
#             it wraps to in 32 bits is also in the list (a wrong match for int code)
#   extreme - balances only -2*10^9, 0 and 2*10^9, k = 2*10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 2 * 10**9
if mode == "small":
    k = rng.randint(0, 5)
    a = [rng.randint(-10, 10) for _ in range(n)]
elif mode == "dense":
    k = rng.randint(1, 3)
    base = rng.randint(-V, V - 100)
    a = [base + rng.randint(0, 40) for _ in range(n)]
elif mode == "same":
    k = 0
    x = rng.randint(-V, V)
    a = [x] * n
elif mode == "zero":
    k = 0
    pool = [rng.randint(-V, V) for _ in range(max(1, n // 50))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "wrap":
    k = rng.randint(1500000000, V)
    a = []
    while len(a) < n:
        x = rng.randint(2**32 - V - k, V)
        r = rng.random()
        if r < 0.4:
            a.append(x)
            a.append(x + k - 2**32)
        elif r < 0.6 and x - k >= -V:
            a.append(x)
            a.append(x - k)
        else:
            a.append(rng.randint(-V, V))
    a = a[:n]
    rng.shuffle(a)
elif mode == "extreme":
    k = V
    a = [rng.choice([-V, 0, V]) for _ in range(n)]
else:
    a = [rng.randint(-V, V) for _ in range(n)]
    k = abs(rng.choice(a) - rng.choice(a))
    if k > V:
        k = rng.randint(0, V)
    # Plant some exact partners so the answer is not tiny.
    for _ in range(n // 4):
        i = rng.randrange(n)
        y = a[rng.randrange(n)] + rng.choice([k, -k])
        if -V <= y <= V:
            a[i] = y
print(n, k)
print(" ".join(map(str, a)))
