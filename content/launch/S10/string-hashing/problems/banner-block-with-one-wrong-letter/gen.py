import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def tm(L):
    return "".join("ab"[bin(i).count("1") % 2] for i in range(L))


def built(n, d, ab):
    block = "".join(rng.choice(ab) for _ in range(d))
    return list((block * (n // d + 1))[:n])


orders = []
if kind in ("small", "typo", "two", "clean"):
    n = A[2]
    d = rng.choice([1, 2, 3, 4])
    s = built(n, d, "ab" if kind != "two" else "abc")
    hits = {"small": rng.randint(0, 3), "typo": 1, "two": 2, "clean": 0}[kind]
    for _ in range(hits):
        s[rng.randrange(n)] = rng.choice("abc")
    s = "".join(s)
    for _ in range(12):
        l = rng.randint(1, max(1, n // 3))
        orders.append((l, rng.randint(max(l, n - 4), n)))
elif kind in ("large", "far", "near", "random"):
    n = 200000
    if kind == "random":
        s = "".join(rng.choice("ab") for _ in range(n))
    else:
        s = built(n, rng.choice([1, 2, 60, 720]), "ab")
        spots = {"large": [rng.randrange(n)], "far": [n - 5000, n - 2000], "near": [3, 7000]}[kind]
        for p in spots:
            s[p] = "c"
        s = "".join(s)
    for _ in range(2000):
        m = rng.choice([166320, 100800, 151200, 196560, 199999])
        l = rng.randint(1, n - m + 1)
        orders.append((l, l + m - 1))
elif kind == "tail":
    n = 200000
    s = "a" * 166318 + "bb"
    s += "a" * (n - len(s))
    orders = [(1, 166320)] * 2000
elif kind == "thue":
    s = tm(4096) * 16 + "a" * 100
    n = len(s)
    orders = [(1, 2048 * k) for k in range(1, 33)] + [(1, 4096), (2049, 6144)]
print(n, len(orders))
print(s)
for l, r in orders:
    print(l, r)
