import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
def word(lo, hi, use=letters):
    return "".join(rng.choice(use) for _ in range(rng.randint(lo, hi)))
codes = []
if kind == "random":
    codes = [word(1, 4) for _ in range(n)]
elif kind == "long":
    codes = [word(2, 6) for _ in range(n)]
elif kind == "cover" or kind == "full":
    # split the whole code space, then maybe open one gap
    parts = [""]
    while len(parts) + k - 1 <= n:
        i = rng.randrange(len(parts)) if rng.random() < 0.6 else 0
        stem = parts.pop(i)
        parts += [stem + c for c in letters]
    codes = [p for p in parts if p] or list(letters)
    if kind == "cover" and len(codes) > 1:
        i = rng.randrange(len(codes))
        gone = codes.pop(i)
        if rng.random() < 0.6:
            codes.append(gone + rng.choice(letters))
    for _ in range(rng.randint(0, 2)):
        codes.append(rng.choice(codes) + word(1, 2))
    rng.shuffle(codes)
elif kind == "deeptrap":
    # the first gap in dictionary order is deep, a later one is short
    d = rng.randint(3, 6)
    codes = ["a" * d]
    for c in letters[1:-1]:
        codes.append(c)
    codes.append(letters[-1] + "a")
elif kind == "caterpillar":
    used, i = 0, 0
    last = letters[-1]
    while used + i * (k - 1) + (k - 1) * 1 <= n:
        for c in letters[:-1]:
            codes.append(last * i + c)
        used += (i + 1) * (k - 1)
        i += 1
    if rng.random() < 0.5:
        codes.append(last * i)
    rng.shuffle(codes)
elif kind == "layer":
    # every string of one length, except possibly the very last one
    depth, drop = A[4], A[5]
    codes = [""]
    for _ in range(depth):
        codes = [w + c for w in codes for c in letters]
    if drop:
        codes.pop()
    rng.shuffle(codes)
elif kind == "bushy":
    codes = [word(8, 12) for _ in range(n)]
elif kind == "one":
    codes = [letters[0] * n]
print(len(codes), k)
print("\n".join(codes))
