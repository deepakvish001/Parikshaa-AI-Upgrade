import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "random":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "few":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "same":
    s = rng.choice(letters) * n
elif kind == "runs":
    out = []
    while len(out) < n:
        out += [rng.choice("abcd")] * rng.randint(1, max(1, n // 4))
    s = "".join(out[:n])
elif kind == "ends":
    mid = rng.choice("mn")
    body = [mid] * n
    for c in "xyz":
        body[rng.randrange(n)] = c
    s = "".join(body)
elif kind == "distinct":
    s = "".join(rng.sample(letters, min(n, 26)))
else:
    half = "".join(rng.choice(letters) for _ in range((n + 1) // 2))
    s = (half + half[::-1])[:n]
print(s)
