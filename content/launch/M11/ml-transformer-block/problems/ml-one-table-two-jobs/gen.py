import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, v, d, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "one")
    V = v if full else rng.randint(2, v)
    D = d if full else rng.randint(1, d)
    N = n if full else rng.randint(1, n)
    top = {"big": 5, "full": 1, "one": 1}.get(kind, 2)
    num = lambda hi: "%.2f" % rng.uniform(-hi, hi)
    out.append("%d %d %d" % (V, D, N))
    out += [" ".join(num(top) for _ in range(D)) for _ in range(V)]
    out += [" ".join(num(top) for _ in range(D)) for _ in range(D)]
    few = 1 if kind == "one" else 2 if kind == "repeat" else V
    out.append(" ".join(str(rng.randrange(few)) for _ in range(N)))
    out.append(" ".join(str(rng.randrange(V)) for _ in range(N)))
print("\n".join(out))
