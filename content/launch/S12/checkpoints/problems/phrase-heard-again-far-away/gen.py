import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "period":
    block = "".join(rng.choice("abc") for _ in range(rng.randint(2, 5)))
    s = (block * (n // len(block) + 1))[:n]
elif kind == "copies":
    block = "".join(rng.choice("abc") for _ in range(max(1, n // 4)))
    s = ""
    while len(s) < n:
        s += block if rng.random() < 0.7 else rng.choice("abc")
    s = s[:n]
elif kind == "nearfar":
    block = "".join(rng.choice(letters) for _ in range(max(1, n // 10)))
    tail = "".join(rng.choice("ab") for _ in range(n))
    s = (block + block + tail)[: n - max(1, n // 20)] + block[: max(1, n // 20)]
else:
    s = "".join(rng.choice(letters) for _ in range(n))
s = s[:n]
n = len(s)
print(s)
print(q)
for _ in range(q):
    pick = rng.random()
    i = rng.randint(1, n)
    if pick < 0.4:
        d = rng.randint(1, min(n, 6))
    elif pick < 0.6:
        edge = max(i - 1, n - i)
        d = max(1, min(n, edge + rng.randint(-1, 1)))
    else:
        d = rng.randint(1, n)
    if kind in ("same", "period") and pick >= 0.9:
        i, d = 1, max(1, n // 2)
    print(i, d)
