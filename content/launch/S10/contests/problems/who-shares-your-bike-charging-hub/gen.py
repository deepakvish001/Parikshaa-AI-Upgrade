import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind, mode = A
if kind == "path":
    up = [i - 1 for i in range(2, n + 1)]
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    up = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
elif kind == "caterpillar":
    up = [i - 1 if i == 2 else (i - 2 if i % 2 == 0 else i - 1) for i in range(2, n + 1)]
    up = [max(1, p) for p in up]
elif kind == "broom":
    half = max(1, n // 2)
    up = [i - 1 if i <= half else half for i in range(2, n + 1)]
else:
    up = [rng.randint(1, i - 1) for i in range(2, n + 1)]
events = []


def near_top():
    return rng.randint(1, min(n, 3))


for j in range(q):
    if mode == "mix":
        events.append((rng.randint(1, 2), rng.randint(1, n)))
    elif mode == "few":
        pick = rng.randint(1, min(n, 4))
        events.append((rng.randint(1, 2), rng.choice([pick, n, max(1, n // 2)])))
    elif mode == "top":
        if rng.randrange(8) == 0:
            events.append((1, rng.randint(max(1, n - 50), n)))
        else:
            events.append((2, near_top()))
    elif mode == "build":
        if j < q // 2:
            events.append((1, rng.randint(1, n)))
        else:
            events.append((2, rng.choice([near_top(), rng.randint(1, n)])))
    elif mode == "ask":
        events.append((2, rng.randint(1, n)))
    else:
        if j % 2:
            events.append((2, near_top()))
        else:
            events.append((1, rng.randint(max(2, n // 2), n) if n > 1 else 1))
events[-1] = (2, events[-1][1])
print(n, q)
if n > 1:
    print(*up)
for e in events:
    print(*e)
