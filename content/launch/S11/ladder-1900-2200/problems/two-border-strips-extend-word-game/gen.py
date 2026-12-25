import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
def make(size, style):
    if style == "two":
        return "".join(rng.choice("ab") for _ in range(size))
    if style == "three":
        return "".join(rng.choice("abc") for _ in range(size))
    if style == "all":
        return "".join(rng.choice(letters) for _ in range(size))
    if style == "same":
        return "a" * size
    if style == "period":
        p = "".join(rng.choice("abc") for _ in range(rng.randint(2, 6)))
        return (p * (size // len(p) + 1))[:size]
    if style == "thue":
        return "".join("ab"[bin(i).count("1") % 2] for i in range(size))
    if style == "rare":
        s = ["a"] * size
        for _ in range(max(1, size // 30)):
            s[rng.randrange(size)] = rng.choice("bcd")
        return "".join(s)
    pool = [letters[i:] for i in range(26)]
    return "".join(rng.choice(pool) for _ in range(size // 10 + 1))[:size]
if kind == "mix":
    print(make(n, rng.choice(["two", "three", "rare"])))
    print(make(m, rng.choice(["two", "three", "period"])))
else:
    print(make(n, kind))
    print(make(m, kind))
