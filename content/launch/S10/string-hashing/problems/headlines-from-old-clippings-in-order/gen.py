import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, h, t, kind = A[1], A[2], A[3], A[4]
lists = []
if kind == "thue":
    one = "".join("ab"[bin(i).count("1") % 2] for i in range(2048))
    two = "".join("ba"[bin(i).count("1") % 2] for i in range(2048))
    page = one + two + "ab"
    page += "a" * (n - len(page))
    for _ in range(h):
        pick = rng.choice([1, 2049])
        size = rng.choice([1024, 2048, 2048])
        lists.append([(pick, pick + size - 1), (rng.choice([4097, 4098]),) * 2])
elif kind == "long":
    page = "a" * (n - 1) + "b"
    for _ in range(h):
        lists.append([(1, n - 1 - rng.randrange(3)) for _ in range(t)])
    for one in lists[::7]:
        one.append((n, n))
elif kind == "cuts":
    page = "".join(rng.choice("ab") for _ in range(n))
    roots = []
    for _ in range(3):
        l = rng.randint(1, n)
        roots.append((l, rng.randint(l, n)))
    for _ in range(h):
        l, r = rng.choice(roots)
        r = rng.choice([r, r, rng.randint(l, r)])
        parts = []
        while l <= r:
            stop = r if len(parts) == t - 1 else rng.randint(l, r)
            parts.append((l, stop))
            l = stop + 1
        if rng.random() < 0.2:
            x = rng.randint(1, n)
            parts.append((x, x))
        lists.append(parts)
else:
    letters = "a" if kind == "same" else "ab" if kind == "two" else "abcdefghijklmnopqrstuvwxyz"
    page = "".join(rng.choice(letters) for _ in range(n))
    for _ in range(h):
        parts = []
        for _ in range(rng.randint(1, t) if h < 100 else t):
            l = rng.randint(1, n)
            parts.append((l, rng.randint(l, n)))
        lists.append(parts)
spare = 50000 - sum(len(one) for one in lists)
at = 0
while spare < 0:
    if len(lists[at % len(lists)]) > 1:
        lists[at % len(lists)].pop()
        spare += 1
    at += 1
print(n, h)
print(page)
for one in lists:
    print(len(one), " ".join(f"{l} {r}" for l, r in one))
