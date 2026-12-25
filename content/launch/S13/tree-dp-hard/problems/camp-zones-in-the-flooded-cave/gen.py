import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, q, most, kind, flood = A[1:6]
special = []


def gadget(up, r):
    # 19 caverns whose count is 1008, so that its factor count + 1 is 0 modulo 1009
    c = len(up) + 2
    up.append(r)
    up += [c] * 4
    for length in (6, 8):
        up.append(c)
        for _ in range(length - 1):
            up.append(len(up) + 1)
    special.append(c)


if kind in ("gadget", "twins", "gchain"):
    m = max(1, (n - 1) % 19 + 1)
    while m < 4 and n - m >= 38:
        m += 19
    up = parents(m, "path" if kind == "gchain" else "random") if m > 1 else []
    r = rng.randint(1, m)
    while len(up) + 1 < n:
        gadget(up, r if kind == "twins" else m if kind == "gchain" else rng.randint(1, len(up) + 1))
elif kind == "tails":
    # a line with lines of 1008 caverns beside it: each gives a zero factor
    up, spine = [], 1
    while len(up) + 1 < n:
        if rng.random() < 0.6 and len(up) + 1010 < n:
            special.append(len(up) + 2)
            up.append(spine)
            for _ in range(1007):
                up.append(len(up) + 1)
        else:
            up.append(spine)
            spine = len(up) + 1
elif kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
else:
    up = parents(n, kind)
par = [0, 0] + up
print(n, q)
print(*up)
left = min(60000, max(q, q * most))
for i in range(q):
    k = min(rng.randint(1, most), left - (q - 1 - i), n)
    left -= k
    if flood == "deep":
        lo = max(1, n - max(k, n // 10) + 1)
        x = rng.sample(range(lo, n + 1), k)
    elif flood == "nested":
        x, v = [], rng.randint(max(1, n // 2), n)
        while v and len(x) < k:
            x.append(v)
            for _ in range(rng.randint(1, 3)):
                v = par[v]
    elif flood == "special" and special:
        x = set()
        while len(x) < k:
            c = rng.choice(special)
            x.add(rng.choice([c, min(n, c + rng.randint(1, 18)), rng.randint(1, n)]))
        x = list(x)
    elif flood == "last":
        x = [n - i % min(n, 50)]
    else:
        x = rng.sample(range(1 if i % 7 == 0 else 2, n + 1), min(k, n - 1))
    print(len(x), *x)
