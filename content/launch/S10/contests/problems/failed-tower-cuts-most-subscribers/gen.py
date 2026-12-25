import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n = A[1], A[2]
m_want = A[3]
links = set()


def add(u, v):
    if u != v:
        links.add((min(u, v), max(u, v)))


fibre = ["0"] * n
s = [rng.randint(0, 100) for _ in range(n)]
if kind == "tree":
    for v in range(1, n):
        add(v, rng.randrange(v))
elif kind == "path":
    for v in range(1, n):
        add(v, v - 1)
elif kind == "star":
    for v in range(1, n):
        add(v, 0)
elif kind == "cycle":
    for v in range(n):
        add(v, (v + 1) % n)
elif kind == "cactus":
    at = 1
    while at < n:
        hook = rng.randrange(at)
        size = min(rng.randint(1, 5), n - at)
        prev = hook
        for i in range(size):
            add(prev, at + i)
            prev = at + i
        if size > 1 and rng.random() < 0.7:
            add(prev, hook)
        at += size
else:
    for v in range(1, n):
        add(v, rng.randrange(v))
    tries = 0
    while len(links) < min(m_want, n * (n - 1) // 2) and tries < 10 * m_want + 100:
        add(rng.randrange(n), rng.randrange(n))
        tries += 1
style = A[4]
if style == "one":
    fibre[rng.randrange(n)] = "1"
elif style == "end":
    fibre[0] = "1"
elif style == "ends":
    fibre[0] = fibre[n - 1] = "1"
elif style == "few":
    for _ in range(rng.randint(2, 4)):
        fibre[rng.randrange(n)] = "1"
elif style == "all":
    fibre = ["1"] * n
else:
    fibre = ["1" if rng.random() < 0.3 else "0" for _ in range(n)]
    fibre[rng.randrange(n)] = "1"
if len(A) > 5:
    mode = A[5]
    if mode == "heavy":
        s = [100000] * n
    elif mode == "same":
        s = [7] * n
    elif mode == "zero":
        s = [0] * n
label = perm(n)
towers = [0] * n
wired = ["0"] * n
for i in range(n):
    towers[label[i] - 1] = s[i]
    wired[label[i] - 1] = fibre[i]
out = [(label[u], label[v]) if rng.random() < 0.5 else (label[v], label[u]) for u, v in sorted(links)]
rng.shuffle(out)
print(n, len(out))
print(*towers)
print("".join(wired))
for u, v in out:
    print(u, v)
