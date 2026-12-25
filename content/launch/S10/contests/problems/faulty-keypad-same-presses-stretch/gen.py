import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
pairs = []
if kind == "random":
    s = [rng.randint(0, 9) for _ in range(n)]
elif kind == "two":
    s = [rng.choice([0, 9]) for _ in range(n)]
elif kind == "same":
    s = [rng.randint(0, 9)] * n
elif kind == "ramp":
    x, step = rng.randint(0, 9), rng.choice([1, 3, 7, 9])
    s = [(x + i * step) % 10 for i in range(n)]
elif kind == "period":
    p = [rng.randint(0, 9) for _ in range(rng.randint(2, 5))]
    add = rng.randint(1, 9)
    s = [(p[i % len(p)] + add * (i // len(p))) % 10 for i in range(n)]
elif kind == "copies":
    block = [rng.randint(0, 9) for _ in range(max(1, n // 4))]
    s = []
    while len(s) < n:
        add = rng.randint(0, 9)
        s += [(x + add) % 10 for x in block]
        if rng.random() < 0.7:
            s.append(rng.randint(0, 9))
    s = s[:n]
else:
    s = [rng.randint(0, 9)]
    for i in range(n - 1):
        s.append((s[-1] + bin(i).count("1") % 2) % 10)
    for _ in range(q):
        k = 1 << rng.randint(9, 15)
        a = 1 + 2 * k * rng.randint(0, 1) if 3 * k < n else 1
        b = a + k
        if b <= n:
            pairs.append((a, b))
while len(pairs) < q:
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    if kind in ("same", "ramp") and rng.random() < 0.9:
        a, b = rng.randint(1, min(n, 3)), rng.randint(1, min(n, 3))
    elif kind == "copies" and rng.random() < 0.7:
        block = max(1, n // 4)
        a = rng.randint(1, max(1, n - 2 * block))
        b = min(n, a + block + rng.randint(0, 2))
    elif rng.random() < 0.1:
        b = a
    pairs.append((a, b))
print(n, len(pairs))
print("".join(map(str, s)))
for a, b in pairs:
    print(a, b)
