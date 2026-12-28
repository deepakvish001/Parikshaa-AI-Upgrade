import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, length, kind = A[0], A[1], A[2], A[3], A[4], A[5]
bag = "ok okk okay kal milte hain aaj mat aana class kab hai exam offer free recharge win OTP bank 500 call karo jaldi bus late ghar".split()
out = [str(t)]
for _ in range(t):
    m, q = (n, k) if kind.startswith("full") else (rng.randint(1, n), rng.randint(1, k))
    out.append("%d %d" % (m, q))
    for _ in range(m):
        size = length if kind.startswith("full") else rng.randint(1, length)
        if kind == "two" or kind == "full-two":
            s = "".join(rng.choice("ab") for _ in range(size))
        elif kind == "one":
            s = rng.choice("ab") * size
        elif kind == "full-many":
            s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz0123456789") for _ in range(size))
        else:
            s = rng.choice(bag)
            while len(s) < size:
                s += " " + rng.choice(bag)
            s = s[:size].strip()
        out.append(s)
print("\n".join(out))
