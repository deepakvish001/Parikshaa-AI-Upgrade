import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def word(k, letters="abc"):
    return "".join(rng.choice(letters) for _ in range(k))
def cut(s, k):
    i = rng.randrange(max(1, len(s) - k + 1))
    return s[i:i + k]
if kind == "random":
    s, t = word(n), word(m)
elif kind == "two":
    s, t = word(n, "ab"), word(m, "ab")
elif kind == "cut":
    s = word(n)
    t = cut(s, m)
elif kind == "turned":
    s = word(n)
    t = list(cut(s, m))
    for _ in range(3 * len(t)):
        if len(t) > 2:
            i = rng.randrange(len(t) - 2)
            t[i], t[i + 2] = t[i + 2], t[i]
    t = "".join(t)
elif kind == "same":
    s, t = "a" * n, "a" * m
elif kind == "pairs":
    s = "".join(rng.choice("abc") * 2 for _ in range(n // 2)) or "a"
    t = rng.choice("abc") * 2
elif kind == "alt":
    s = ("ab" * n)[:n]
    t = ("ab" * m)[:m]
elif kind == "shifted":
    s = ("ab" * n)[:n]
    t = ("ba" * m)[:m]
elif kind == "cycle":
    s = ("abc" * n)[:n]
    t = ("abc" * m)[:m]
elif kind == "nothing":
    s = word(n, "ab")
    t = "c" * m
elif kind == "erasable":
    half = word(n // 2)
    s = (half + half[::-1])[:n] or "a"
    t = "bb"
elif kind == "one":
    s = word(n)
    t = rng.choice("abc")
elif kind == "bias":
    s = "".join(rng.choice("aaaaaabc") for _ in range(n))
    t = cut(s, m)
print(s)
print(t)
