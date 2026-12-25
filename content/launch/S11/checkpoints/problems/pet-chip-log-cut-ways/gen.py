import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size, wl = A[1], A[2], A[3]
abc = "abc"
def word(k, letters=2):
    return "".join(rng.choice(abc[:letters]) for _ in range(k))
p = word(rng.randint(1, wl), 2)
if kind == "same":
    p = "a" * rng.randint(max(1, wl // 2), wl)
elif kind == "period":
    p = ("ab" * wl)[: rng.randint(max(1, wl // 2), wl)]
elif kind == "almost":
    k = rng.randint(max(2, wl // 2), wl)
    p = "a" * (k - 1) + "b"
elif kind == "mid":
    k = rng.randint(max(3, wl // 2), wl)
    p = "a" * (k // 2) + "b" + "a" * (k - k // 2 - 1)
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < wl:
        x, y = y, y + x
    p = y[:wl]
elif kind == "three":
    p = word(rng.randint(1, wl), 3)
n = rng.randint(max(1, size // 2), size)
out = []
have = 0
while have < n:
    k = rng.randint(1, len(p))
    if rng.random() < 0.3:
        k = rng.randint(1, min(3, len(p)))
    q = p[:k] if rng.random() < 0.5 else p[len(p) - k:]
    out.append(q)
    have += len(q)
t = "".join(out)[:size]
if kind == "broken":
    i = rng.randrange(len(t))
    t = t[:i] + "c" + t[i + 1:]
elif kind == "noise":
    t = word(n, 2)
elif kind in ("same", "full"):
    t = (p * (size // len(p) + 1))[:size]
if kind == "same":
    t = "a" * size
print(p)
print(t)
