import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def repeat(q, alpha):
    unit = "".join(rng.choice(alpha) for _ in range(q))
    return list((unit * (n // q + 1))[:n])
def spoil(s, spots, alpha):
    for i in spots:
        s[i] = rng.choice([c for c in alpha if c != s[i]])
    return s
if kind == "ab":
    s = [rng.choice("ab") for _ in range(n)]
elif kind == "clean":
    s = repeat(rng.randint(1, max(1, n // 3)), "abc")
elif kind == "one":
    s = spoil(repeat(rng.randint(1, max(1, n // 3)), "ab"), [rng.randrange(n)], "abc")
elif kind == "two":
    s = spoil(repeat(rng.randint(1, max(1, n // 3)), "ab"), rng.sample(range(n), min(n, 2)), "abc")
elif kind == "gap":
    q = rng.randint(1, max(1, n // 4))
    s = repeat(q, "ab")
    i = rng.randrange(n)
    s = spoil(s, [j for j in (i, i + q) if j < n], "ab")
elif kind == "same":
    s = ["a"] * n
elif kind == "mid":
    s = spoil(["a"] * n, [n // 2], "ab")
elif kind == "edge":
    s = spoil(repeat(7, letters), [rng.choice([0, n - 1])], letters)
elif kind == "inside":
    s = spoil(repeat(11, letters), [n // 2 + 3], letters)
elif kind == "pair":
    s = spoil(repeat(13, "ab"), [n // 3, 2 * n // 3], "ab")
elif kind == "thue":
    s = ["a" if bin(i).count("1") % 2 == 0 else "b" for i in range(n)]
else:
    s = [rng.choice(letters) for _ in range(n)]
print("".join(s))
