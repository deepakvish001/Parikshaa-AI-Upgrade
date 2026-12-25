import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def graph(n, kind):
    t = list(range(n))
    if kind == "random":
        t = [rng.randrange(n) for _ in range(n)]
    elif kind == "perm":
        rng.shuffle(t)
    elif kind == "loop":
        t = [(i + 1) % n for i in range(n)]
    elif kind in ("path", "tail", "half"):
        loop = {"path": 1, "tail": min(n, 3), "half": max(1, n // 2)}[kind]
        t = [i - 1 for i in range(n)]
        t[0] = loop - 1
    elif kind == "star":
        t = [0] * n
    elif kind == "pairs":
        t = [i ^ 1 if i ^ 1 < n else i for i in range(n)]
    elif kind == "broom":
        h = max(1, n // 2)
        t = [max(i - 1, 0) if i < h else h - 1 for i in range(n)]
    elif kind == "bushy":
        t = [rng.randrange(i) if i else 0 for i in range(n)]
    elif kind == "parts":
        start = 0
        while start < n:
            size = min(n - start, rng.randint(1, max(2, n // 4)))
            loop = rng.randint(1, max(1, size // 2))
            for i in range(size):
                if i < loop:
                    t[start + i] = start + (i + 1) % loop
                else:
                    t[start + i] = start + rng.randrange(max(0, i - 2), i)
            start += size
    name = list(range(n))
    rng.shuffle(name)
    out = [0] * n
    for i in range(n):
        out[name[i]] = name[t[i]] + 1
    return out

kind, n = A[1], A[2]
if n <= 9:
    n = min(n, 6)
    print(n, rng.choice([0, 1, 1, 2, 2]))
    if kind in ("broom", "bushy") or rng.random() < 0.2:
        kind = rng.choice(["broom", "bushy", "tail"])
else:
    k = rng.choice([1, 2, 30, 1000, n // 4, n])
    if A[0] > 200:
        k = [n // 2, n, 1000, 3000, n // 4, n, 5000, 2000][A[0] - 201]
    print(n, k)
print(*graph(n, kind))
