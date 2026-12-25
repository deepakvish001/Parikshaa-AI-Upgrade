import random
import sys

# Other kinds: "deep" is a long path built by requests, then many requests at its far end.
# "blocks" fills clubs to exactly k, then asks inside full clubs and between them.
# "halves" builds half-size clubs, joins two of them into exactly k, then asks again.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "chain":
    k = n
elif kind == "small":
    k = rng.randint(1, max(1, n // 2 + 1))
else:
    k = rng.randint(1, n)
if kind in ("deep", "blocks", "halves"):
    reqs = []
    if kind == "deep":
        k = n
        top = min(n, m // 2)
        reqs = [(i + 1, i) for i in range(1, top)]
        reqs += [(1, 1)] * (m - len(reqs))
    else:
        k = 1000 if n >= 2000 else 8
        step = k if kind == "blocks" else k // 2
        order = rng.sample(range(1, n + 1), n)
        for s in range(0, n - step + 1, step):
            for i in range(s + 1, s + step):
                if len(reqs) < m * 3 // 5:
                    reqs.append((order[s], order[i]))
        built = len(reqs) // (step - 1)
        if kind == "halves":
            # two half-size clubs fill the hall exactly, asked through non leaders
            for c in range(0, built - 1, 2):
                if len(reqs) < m * 4 // 5:
                    reqs.append((order[c * step + step - 1], order[(c + 1) * step + step - 1]))
        used = built * step
        while len(reqs) < m:
            x = rng.randrange(used)
            if rng.random() < 0.5:
                y = x // step * step + rng.randrange(step)
            else:
                y = rng.randrange(used)
            reqs.append((order[x], order[y]))
    print(n, k, m)
    for r in reqs:
        print(*r)
    sys.exit()

print(n, k, m)
for i in range(m):
    if kind == "chain" and i + 2 <= n:
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
