import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "tight", "zeros", "rich", "none", "nozero"):
    n = rng.randint(1, 3000) if kind != "zeros" else rng.choice([100, 1000, 1001, 2000, 505])
    if kind == "rich":
        stock = [rng.randint(4, 40) for _ in range(10)]
    elif kind == "none":
        stock = [rng.randint(0, 3)] + [0] * 9
        if rng.random() < 0.5:
            stock[rng.randint(1, 9)] = 1
    elif kind == "tight":
        stock = [rng.randint(0, 1) for _ in range(10)]
    elif kind == "nozero":
        stock = [0] + [rng.randint(0, 3) for _ in range(9)]
    else:
        stock = [rng.randint(0, 3) for _ in range(10)]
else:
    w = A[2]
    n = "".join([rng.choice("123456789")] + [rng.choice("0123456789") for _ in range(w - 1)])
    if kind == "full":
        n, stock = "9" * w, [40] * 10
    elif kind == "half":
        n, stock = "9" * w, [w // 10 + 1] * 10
    elif kind == "two":
        n, stock = "9" * w, [0, 25, 0, 0, 0, 0, 0, 25, 0, 0]
    else:
        stock = [rng.randint(2, 12) for _ in range(10)]
print(n)
print(*stock)
