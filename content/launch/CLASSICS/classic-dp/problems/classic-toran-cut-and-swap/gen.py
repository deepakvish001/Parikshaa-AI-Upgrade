import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def scramble(a):
    if len(a) == 1:
        return a
    k = rng.randint(1, len(a) - 1)
    x, y = scramble(a[:k]), scramble(a[k:])
    return y + x if rng.random() < 0.5 else x + y


letters = "abcdefghijklmnopqrstuvwxyz"
k = {"yes": 4, "two": 2, "wide": 26, "shuffle": 3, "change": 3, "same": 2, "one": 1, "block": 26, "bits": 2}[kind]
s = "".join(rng.choice(letters[:k]) for _ in range(n))
if kind == "wide":
    s = "".join(rng.sample(letters, min(n, 26))) + "".join(rng.choice(letters) for _ in range(max(0, n - 26)))
t = scramble(s)
if kind in ("shuffle", "bits"):
    u = list(s)
    rng.shuffle(u)
    t = "".join(u)
if kind == "change":
    p = rng.randrange(n)
    t = t[:p] + ("z" if t[p] != "z" else "y") + t[p + 1:]
if kind == "same":
    t = s
if kind == "block":
    q = max(1, n // 4)
    s = "".join(rng.sample(letters, min(n, 26))) + "a" * max(0, n - 26)
    a, b, c, d = s[:q], s[q:2 * q], s[2 * q:3 * q], s[3 * q:]
    t = scramble(b) + scramble(d) + scramble(a) + scramble(c) if d else scramble(s)
print(s)
print(t)
