import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, K, far, top, shape = A[1], A[2], A[3], A[4], A[5]
base = rng.randint(1, max(1, min(500 - far, 9))) if far < 500 else 1
far = min(far, 500 - base)
if shape == "steps":
    # all lengths differ by multiples of g, so many totals are impossible
    g = rng.choice([2, 3, 4])
    over = [g * rng.randint(0, far // g) for _ in range(n)]
elif shape == "ends":
    # cheap rods only at the two ends, a few dear ones between them
    over = [rng.choice([0, far]) for _ in range(n)]
    for i in range(0, n, 3):
        over[i] = rng.randint(0, far)
elif shape == "few":
    pick = [rng.randint(0, far) for _ in range(3)]
    over = [rng.choice(pick) for _ in range(n)]
elif shape == "wide":
    # the shortest, the longest and long ones: halves cannot be equal
    over = [0 if i % 4 == 0 else far - rng.randint(0, far // 5) for i in range(n)]
else:
    over = [rng.randint(0, far) for _ in range(n)]
if n > 1:
    over[0], over[1] = 0, over[1] if shape == "steps" else far
price = []
for x in over:
    if shape == "ends":
        p = top // 9 + 1 if x in (0, far) else rng.randint(top // 2 + 1, top)
    elif shape == "line":
        # the price per metre is nearly the same, so many mixtures are close to the best
        p = 1 + (top - top // 50 - 1) * x // max(1, far) + rng.randint(0, top // 50)
    elif shape == "top":
        p = top
    elif shape == "bow":
        p = 1 + (top - 1) * x * (2 * far - x) // max(1, far * far)
    elif shape == "dip":
        p = 1 + (top - 1) * (2 * x - far) ** 2 // max(1, far * far)
    else:
        p = rng.randint(1, top)
    price.append(max(1, min(top, p)))
kind = A[6]
if kind == "low":
    T = K * base + rng.randint(0, 3 * far)
elif kind == "high":
    T = K * (base + far) - rng.randint(0, min(K * far, 3 * far))
elif kind == "out":
    T = K * (base + far) + rng.randint(1, 5) if rng.random() < 0.5 else max(1, K * base - 1)
elif kind == "any":
    T = K * base + rng.randint(0, K * far)
else:
    # a length that some choice of rods has
    share = [rng.random() ** 3 for _ in range(n)]
    whole, left, T = sum(share), K, 0
    for i in range(n):
        c = left if i == n - 1 else min(left, int(K * share[i] / whole))
        left -= c
        T += c * (base + over[i])
T = max(1, min(T, 5 * 10**11))
rows = [(base + x, p) for x, p in zip(over, price)]
rng.shuffle(rows)
print(n, K, T)
for a, p in rows:
    print(a, p)
