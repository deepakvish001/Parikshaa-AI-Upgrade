import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = n if kind in ("full", "noise") else rng.randint(1, n)
    stay = rng.randint(1, max(1, k // 3))
    price = rng.randint(1, 60)
    if kind == "tie":
        stay, price = rng.randint(1, min(2, k)), rng.randint(1, 8)
        x = [rng.randint(0, 3) for _ in range(k)]
        x = [v if v < 3 else 4 for v in x]
    elif kind == "bump":
        x = [10] * k
        a = rng.randint(0, k - 1)
        b = min(k, a + rng.randint(1, 4))
        for i in range(a, b):
            x[i] = 10 + rng.randint(3, 9)
        price, stay = rng.randint(5, 60), rng.randint(1, max(1, min(2, k // 3)))
    elif kind == "noise":
        x = [rng.randint(0, 300) for _ in range(k)]
        price, stay = 60000, 20
    else:
        x, level, left = [], 0, 0
        size = max(2, k // 5) if kind == "mix" else 400
        for _ in range(k):
            if left == 0:
                level, left = rng.randint(10, 60 if kind == "mix" else 280), rng.randint(1, size)
            left -= 1
            x.append(max(0, min(300, level + rng.randint(-3, 3) * (1 if kind == "mix" else 6))))
        if kind != "mix":
            price, stay = 3000, 5
        else:
            price = rng.randint(1, 300)
    out += ["%d %d %d" % (k, price, stay), " ".join(map(str, x))]
print("\n".join(out))
