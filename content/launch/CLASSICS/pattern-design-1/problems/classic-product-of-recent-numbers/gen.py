import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
limit = 2**31 - 1
print(q)
run, total, asked = 1, 0, 0
for i in range(q):
    last = i == q - 1
    ask = total > 0 and (rng.random() < 0.45 or (last and asked == 0))
    if kind == "long":
        ask = i >= q // 2
    if total == 0 and not last:
        ask = False
    if ask:
        if kind == "long":
            k = total - rng.randrange(3)
        elif kind in ("edge", "ones"):
            k = rng.choice([total, 1, max(1, total - 1), rng.randint(1, total)])
        else:
            k = rng.randint(1, total)
        print("?", max(1, k))
        asked += 1
        continue
    if kind == "zeros":
        x = rng.choice([0, 0, 1, 2, 3])
    elif kind == "allzero":
        x = 0
    elif kind == "ones":
        x = rng.choice([1] * 20 + [2, 0])
    elif kind == "long":
        x = 2 if i % 2000 == 0 else 1
    elif kind == "big":
        x = rng.choice([100, 97, 64, 2, 1])
    else:
        x = rng.choice([0, 1, 2, 3, 4, 5, 10])
    if run * x > limit:
        x = 0 if rng.random() < 0.5 else 1
    run = 1 if x == 0 else run * x
    total += 1
    print("+", x)
