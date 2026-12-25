import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


seed, k, hi, kind = A[0], A[1], A[2], A[3]
if kind == "any":
    t = arr(k, 1, hi)
elif kind == "same":
    t = [rng.randint(1, hi)] * k
elif kind == "late":
    t = [rng.randint(max(1, hi - 100), hi) for _ in range(k)]
elif kind == "tail":
    t = [rng.randint(max(1, hi - 100), hi) for _ in range(k - 1)] + [rng.randint(1, 3)]
else:
    g = []
    for n in range(700):
        s = {g[a] ^ g[n - c - a] for c in (3, 4) for a in range(n - c + 1)}
        v = 0
        while v in s:
            v += 1
        g.append(v)
    f = lambda n: g[n] if n < 700 else g[213 + (n - 213) % 36]
    while True:
        t = arr(k - 1, 1, hi)
        x = 0
        for n in t:
            x ^= f(n)
        if kind == "lose":
            pool = [n for n in range(1, min(hi, 699) + 1) if g[n] == x]
        else:
            pool = [n for n in range(1, min(hi, 699) + 1) if g[n] != x]
        if pool:
            break
    t.append(rng.choice(pool))
    rng.shuffle(t)
print(k)
print(*t)
