import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, s, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "block") else rng.randint(1, n)
    f = rng.randint(1, m)
    if kind == "ends":
        f = rng.choice([1, m, max(1, m - 1), min(2, m)])
    c = min(m - 1, s if kind in ("full", "block") else rng.randint(0, s))
    if kind == "open":
        c = 0
    if kind in ("block", "around") and c:
        mid = m // 2 if kind == "block" else f
        a = max(1, min(m - c, mid - rng.randint(0, c)))
        closed = list(range(a, a + c))
        if kind == "block":
            f = rng.choice([a - 1, a, a + c, a + c + 1, max(1, a - 2)])
            f = min(m, max(1, f))
    else:
        closed = sorted(rng.sample(range(1, m), c))
    out += ["%d %d" % (m, f), " ".join(map(str, [c] + closed))]
print("\n".join(out))
