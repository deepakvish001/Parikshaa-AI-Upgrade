import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, seed = A[1], A[2], A[3], A[0]


def tree(n, shape):
    return [(rng.randint(max(1, i - 2) if shape == "deep" else 1, i - 1), i) for i in range(2, n + 1)]


halls = [rng.choice("TR.") for _ in range(n)]
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
    halls = ["T"] * (n // 2) + ["R"] * (n - n // 2)
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
    halls = ["T"] + ["R"] * (n - 1)
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else tree(n, "random")
elif kind == "doubled":
    es = tree(n, "deep")
    es += [e for e in es if rng.random() < 0.6]
elif kind == "tree":
    es = tree(n, "random")
elif kind == "norocket":
    es = tree(n, "random")
    halls = [rng.choice("T.") for _ in range(n)]
elif kind == "ties":
    es = [(i, i + 1) for i in range(1, n)]
    halls = ["."] * n
    halls[0] = "T"
    halls[-1] = "R"
elif kind == "comb":
    half = n // 2
    es = [(i, i + 1) for i in range(1, half)] + [(rng.randint(1, half), i) for i in range(half + 1, n + 1)]
    halls = ["T"] * half + ["R"] * (n - half)
elif kind == "dumbbell":
    half = n // 2
    es = [(i, i + 1) for i in range(1, half)] + [(half, 1)]
    es += [(i, i + 1) for i in range(half + 1, n)] + [(n, half + 1), (1, half + 1)]
    halls = ["T"] * half + ["R"] * (n - half)
else:
    es = tree(n, "random")
extra = max(0, min(m, 60000) - len(es)) if kind in ("random", "deepmix") else 0
if kind == "deepmix":
    es = tree(n, "deep")
    extra = max(0, m - len(es))
    for _ in range(extra):
        u = rng.randint(1, n - 3)
        es.append((u, u + rng.randint(1, 3)))
else:
    for _ in range(extra):
        u, v = rng.sample(range(1, n + 1), 2)
        es.append((u, v))
es = [e for e in es if e[0] != e[1]]
name = list(range(1, n + 1))
if seed % 2 == 0:
    rng.shuffle(name)
kinds = [""] * n
for i in range(n):
    kinds[name[i] - 1] = halls[i]
rng.shuffle(es)
print(n, len(es))
print("".join(kinds))
for u, v in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
