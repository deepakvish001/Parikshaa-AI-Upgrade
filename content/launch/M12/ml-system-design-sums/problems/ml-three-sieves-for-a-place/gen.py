import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    s = q if kind == "full" else rng.randint(1, q)
    m = n if kind == "full" else rng.randint(1, n)
    x, y = (8, 8) if kind == "full" else (rng.randint(1, min(8, m)), rng.randint(1, min(8, m)))
    firsts = sorted(rng.sample(range(1, m + 1), x))
    seconds = sorted(rng.sample(range(1, max(y, m // 3 if kind != "mix" else m) + 1), y))
    show = rng.randint(1, max(1, m // 12)) if kind != "strict" else 1
    base, c1, c2 = rng.randint(0, 50), rng.randint(1, 5), rng.randint(5, 40)
    most = base + c1 * firsts[-1] + c2 * seconds[-1]
    budget = most if kind in ("trap", "full") else rng.randint(most // 4, most)
    out += ["%d %d %d %d %d" % (s, m, x, y, show), "%d %d %d %d" % (base, c1, c2, budget)]
    out += [" ".join(map(str, firsts)), " ".join(map(str, seconds))]
    right = [rng.randrange(m) for _ in range(s)]
    out.append(" ".join(map(str, right)))
    if kind == "ties":
        levels = [(3, 1), (3, 1), (3, 1)]
    elif kind == "trap":
        levels = [(500, 420), (500, 200), (500, 330)]
    else:
        levels = [(500, 200), (500, 300), (500, 450)]
    for spread, lift in levels:
        for i in range(s):
            row = [rng.randint(0, spread) for _ in range(m)]
            row[right[i]] += rng.randint(lift // 2, lift)
            out.append(" ".join(map(str, row)))
print("\n".join(out))
