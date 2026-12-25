import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, s, q, top, kind = A[1], A[2], A[3], A[4], A[5]
L = "ABCDEF"[:s]


def word(k, n):
    return "".join(rng.choice(L) for _ in range(n))


if kind == "thue":
    words = ["AB", "BA"] + [word(k, 2) for k in range(2, s)]
elif kind == "slow":
    words = ["AB"] + [L[k] * 2 for k in range(1, s)]
elif kind == "uneven":
    words = ["AB"] + [L[min(k + 1, s - 1)] * 2 for k in range(1, s - 1)] + [L[s - 1] * 4]
elif kind == "long":
    words = [word(k, 4) for k in range(s)]
elif kind == "short":
    words = [word(k, 2) for k in range(s)]
else:
    words = [word(k, rng.randint(2, 4)) for k in range(s)]
words[0] = "A" + words[0][1:]
print(m, s, q)
print("\n".join(words))
density = rng.choice([0.2, 0.35, 0.6])
for k in range(s):
    for i in range(m):
        if kind in ("dense", "long", "uneven"):
            print("".join("1" if rng.random() < 0.95 else "0" for _ in range(m)))
        else:
            print("".join("1" if rng.random() < density else "0" for _ in range(m)))
for t in range(q):
    if top > 10**12:
        length = top - rng.randint(0, 1000) if t % 3 else rng.randint(top // 1000, top)
    elif t % 3 == 0:
        length = min(top, max(1, 2 ** rng.randint(0, 12) + rng.randint(-1, 1)))
    else:
        length = rng.randint(1, top)
    print(length, rng.randint(1, m))
