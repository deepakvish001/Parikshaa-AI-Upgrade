import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]


def half(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))


def pal(m, letters):
    h = half(m // 2, letters)
    return h + (rng.choice(letters) if m % 2 else "") + h[::-1]


letters = rng.choice(["ab", "abc", "abcdefghijklmnopqrstuvwxyz"])
if kind == "pal":
    s = pal(n, letters)
elif kind == "one":
    t = pal(max(n - 1, 0), letters)
    p = rng.randint(0, len(t))
    s = t[:p] + rng.choice(letters) + t[p:]
elif kind == "two":
    t = list(pal(n, letters))
    for _ in range(2):
        t[rng.randrange(n)] = rng.choice(letters)
    s = "".join(t)
elif kind == "same":
    s = list("a" * n)
    if rng.random() < 0.7:
        s[rng.randrange(n)] = "b"
    s = "".join(s)
elif kind == "trap":
    w = half(max((n - 6) // 4, 0), "ab")
    inner = "ac" + pal(max(n - 2 * len(w) - 5, 1), "b") + "ca"
    s = w + inner + "c" + w[::-1]
elif kind == "trapl":
    w = half(max((n - 6) // 4, 0), "ab")
    inner = "ac" + pal(max(n - 2 * len(w) - 5, 1), "b") + "ca"
    s = w + "c" + inner + w[::-1]
elif kind == "middle":
    h = half(n // 2 - 1, "ab")
    s = h + "xy" + h[::-1]
else:
    s = half(n, letters)
print(s)
