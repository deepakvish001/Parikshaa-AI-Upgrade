import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "one") else rng.randint(1, n)
    tools = 1 if kind == "one" else rng.randint(1, 6)
    if kind == "full":
        tools = 50
    start = rng.randint(1, 20000 if kind != "mix" else 400)
    block = 4096 if kind == "full" else rng.choice([1, 64, 100, 128, 1024])
    if kind == "exact":
        block = rng.choice([50, 100])
        start = block * rng.randint(1, 6)
    p_in = rng.randint(1, 1000)
    p_cache = rng.randint(0, p_in)
    p_out = rng.randint(1, 5000)
    if kind == "exact":
        a = [block * rng.randint(0, 3) for _ in range(m)]
        b = [block * rng.randint(0, 3) for _ in range(m)]
    else:
        a = [rng.randint(0, 2000 if kind == "full" else 300) for _ in range(m)]
        b = [rng.randint(0, 2000) for _ in range(m)]
    c = [rng.randrange(tools) for _ in range(m)]
    out += ["%d %d %d %d" % (m, tools, start, block), "%d %d %d" % (p_in, p_cache, p_out)]
    out += [" ".join(map(str, x)) for x in (a, b, c)]
print("\n".join(out))
