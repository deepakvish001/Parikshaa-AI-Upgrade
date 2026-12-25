import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, K, kind, most, share = A[1:6]
bits = lambda p: "".join("1" if rng.random() < p else "0" for _ in range(K))
c = [rng.randint(0, most) for _ in range(K)]
crew = []
if kind == "narrow":
    # one or two scripts each
    for _ in range(n):
        own = rng.sample(range(K), min(K, rng.randint(1, 2)))
        crew.append((rng.randint(1, 3), "".join("1" if j in own else "0" for j in range(K))))
elif kind == "wide":
    crew = [(rng.randint(1, 3), bits(0.85)) for _ in range(n)]
elif kind == "all":
    c = [most] * K
    crew = [(3, "1" * K) for _ in range(n)]
elif kind == "groups":
    # half of the vaults are rich and few can read them, the other half is poor and all can read it
    cut = max(1, K // 2)
    c = [most if j < cut else rng.randint(0, max(1, most // 8)) for j in range(K)]
    for _ in range(n):
        rich = rng.random() < 0.3
        crew.append((3, "".join("1" if (j >= cut or (rich and rng.random() < 0.5)) else "0" for j in range(K))))
elif kind == "cover":
    # small teams that share a pair of scripts, and one popular vault that adds little afterwards
    for i in range(n):
        own = {i % (K - 1) + 1, (i * 7 + 2) % (K - 1) + 1} if K > 1 else {0}
        if rng.random() < 0.6:
            own.add(0)
        crew.append((rng.randint(1, 2), "".join("1" if j in own else "0" for j in range(K))))
    c = [most] * K
elif kind == "single":
    crew = [(3, "".join("1" if j == i % K else "0" for j in range(K))) for i in range(n)]
elif kind == "distinct":
    crew = [(i % 3 + 1, bin(rng.randrange(1 << K) | 1 << K)[3:]) for i in range(n)]
else:
    p = rng.choice([0.25, 0.4, 0.6])
    crew = [(rng.randint(1, 3), bits(p)) for _ in range(n)]
rng.shuffle(crew)
top = min(sum(min(x, n) for x in c), sum(min(h, t.count("1")) for h, t in crew))
G = max(1, min(120000, top * share // 100))
print(n, K, G)
print(*c)
for h, t in crew:
    print(h, t)
