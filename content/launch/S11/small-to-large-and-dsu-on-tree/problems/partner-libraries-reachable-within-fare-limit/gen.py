import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind = A[1], A[2], A[3], A[4]
S = [rng.randint(1, n) for _ in range(n)]
L = [rng.randint(1, n) for _ in range(n)]
if kind in ("few", "chain", "chainrev", "star", "binary", "flat"):
    k = min(n, 3)
    S = [rng.randint(1, k) for _ in range(n)]
    L = [rng.randint(1, k) for _ in range(n)]
elif kind == "same":
    S = [n] * n
    L = [n] * n
elif kind == "distinct":
    S = perm(n)
    L = perm(n)
elif kind == "subjects":
    S = [1] * n
    L = perm(n)
top = 10**6
links = []
if n > 1:
    lab = perm(n)
    if kind in ("chain", "chainrev"):
        for i in range(1, min(n, m + 1)):
            u, v = lab[i - 1], lab[i]
            if kind == "chainrev":
                u, v = v, u
            links.append((u, v, i))
    elif kind == "star":
        for i in range(1, min(n, m + 1)):
            links.append((lab[i], lab[0], i))
    elif kind == "binary":
        step = 1
        level = 1
        while step < n:
            for i in range(0, n - step, 2 * step):
                links.append((lab[i], lab[i + step], level))
            step *= 2
            level += 1
        links = links[:m]
    else:
        hi = 4 if kind in ("flat", "few") else (20 if n <= 50 else top)
        for _ in range(m):
            u, v = rng.sample(range(1, n + 1), 2)
            links.append((u, v, rng.randint(1, hi)))
rng.shuffle(links)
used = [w for _, _, w in links] or [1]
T = []
for _ in range(q):
    r = rng.random()
    if r < 0.6:
        T.append(rng.choice(used) - (1 if rng.random() < 0.3 else 0))
    elif r < 0.7:
        T.append(top)
    elif r < 0.75:
        T.append(0)
    else:
        T.append(rng.randint(0, max(used)))
print(n, len(links), q)
print(*S)
print(*L)
for e in links:
    print(*e)
print(*T)
