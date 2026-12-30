import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, width, kind = A[0], A[1], A[2], A[3]
good = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
out = []
while len(out) < n:
    r = rng.random()
    if r < 0.4:
        p = 57 ** rng.randrange(0, width + 2)
        x = rng.choice([p, p - 1, p + 1, rng.randrange(p * 57), rng.randrange(3000)])
        out.append(f"code {min(x, 10**18)}")
        continue
    size = rng.choice([width, width, width, width + 1, width + 2, max(0, width - 1)])
    text = [rng.choice(good) for _ in range(size)]
    if text and rng.random() < 0.35:
        text[0] = "2"
    if text and rng.random() < (0.5 if kind == "typos" else 0.1):
        text[rng.randrange(size)] = rng.choice("0O1Il-_.#")
    out.append(("read " + "".join(text)).strip())
print(len(out) + 1)
print(width)
print("\n".join(out))
