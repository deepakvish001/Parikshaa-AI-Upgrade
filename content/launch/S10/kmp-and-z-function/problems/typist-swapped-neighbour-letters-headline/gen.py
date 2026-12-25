import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def rand(size, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "rand":
    p, t = rand(m), rand(n)
elif kind == "same":
    p, t = "a" * m, "a" * n
elif kind == "one":
    p = "a" * (m - 1) + "b"
    t = ("a" * rng.randint(0, 3) + "b" + "a" * rng.randint(0, 3))
    while len(t) < n:
        t += "a" * rng.randint(max(0, m - 3), m) + "b"
    t = t[:n]
elif kind == "mid":
    p = "a" * (m // 2) + "b" + "a" * (m - m // 2 - 1)
    t = ("a" * m + "b" + "a" * m) * (n // (2 * m + 1) + 1)
    t = t[:n]
else:
    p = rand(m, "abc")
    pieces, size = [], 0
    while size < n:
        w = list(p)
        roll = rng.randint(0, 5)
        if roll == 1 and m > 1:
            x = rng.randrange(m - 1)
            w[x], w[x + 1] = w[x + 1], w[x]
        elif roll == 2 and m > 1:
            w[m - 2], w[m - 1] = w[m - 1], w[m - 2]
        elif roll == 3:
            w[rng.randrange(m)] = rng.choice("abc")
        elif roll == 4 and m > 1:
            x = rng.randrange(m - 1)
            w[x], w[x + 1] = rng.choice("abc"), rng.choice("abc")
        elif roll == 5 and m > 2:
            x = rng.randrange(m - 2)
            w[x], w[x + 2] = w[x + 2], w[x]
        pieces.append("".join(w))
        size += m
    t = "".join(pieces)[:n]
print(p)
print(t)
