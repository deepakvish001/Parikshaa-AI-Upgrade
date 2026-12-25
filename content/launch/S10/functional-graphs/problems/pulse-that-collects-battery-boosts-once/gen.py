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
big = n > 100
q = 15000 if n >= 29999 else rng.randint(3, 9)
print(n, q)
print(*graph(n, kind))
style = A[0] % 3
top_w = 1000 if big else rng.choice([2, 5, 9])
print(*[rng.randint(1, top_w) for _ in range(n)])
if style == 0:
    b = [rng.randint(0, top_w) for _ in range(n)]
elif style == 1:
    b = [top_w if rng.random() < 0.2 else 0 for _ in range(n)]
else:
    b = [rng.choice([0, top_w, max(0, top_w - 1)]) for _ in range(n)]
print(*b)
for _ in range(q):
    s = rng.randint(1, n)
    r = rng.random()
    if not big:
        e = rng.randint(0, 6) if r < 0.5 else rng.randint(0, 200)
    elif r < 0.3:
        e = 10**15 - rng.randint(0, 10**6)
    elif r < 0.7:
        e = rng.randint(0, 500 * n)
    else:
        e = rng.randint(0, 3000)
    print(s, e)
