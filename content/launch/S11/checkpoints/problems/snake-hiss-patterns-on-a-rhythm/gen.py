import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode, kind = A[1], A[2], A[3]
if kind == "a":
    s = "a" * n
elif kind == "ab":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "abc":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "all":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
elif kind == "period":
    w = "".join(rng.choice("ab") for _ in range(rng.randint(2, 6)))
    s = (w * (n // len(w) + 1))[:n]
elif kind == "broken":
    w = "".join(rng.choice("abc") for _ in range(rng.choice([2, 3, 4, 6])))
    t = list((w * (n // len(w) + 1))[:n])
    for _ in range(max(1, n // 200 if n > 1000 else 1)):
        t[rng.randrange(n)] = "d"
    s = "".join(t)
elif kind == "blocks":
    w = "".join(rng.choice("ab") for _ in range(max(1, n // 8)))
    s = ""
    while len(s) < n:
        s += w + "c" * rng.choice([0, 2, 4])
    s = s[:n]
else:
    s = ("a" * (n // 2) + "b" + "a" * n)[:n]
if mode == "all":
    q = min(n, 10**4)
    ks = list(range(1, q + 1))
else:
    q = 10**4 if n > 1000 else rng.randint(1, 8)
    ks = [rng.choice([1, 2, 3, 4, 6, 12, rng.randint(1, max(1, min(n, 100))), rng.randint(1, 5 * 10**4)]) for _ in range(q)]
print(s)
print(len(ks))
print(*ks)
