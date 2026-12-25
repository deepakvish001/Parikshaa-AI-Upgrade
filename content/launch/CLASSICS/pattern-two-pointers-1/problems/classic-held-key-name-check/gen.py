import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
letters = rng.choice(["ab", "abc", "abcdefghijklmnopqrstuvwxyz"])


def word_of(k):
    w = []
    while len(w) < k:
        w.extend(rng.choice(letters) * rng.choice([1, 1, 2, 3]))
    return "".join(w[:k])


def stretch(w, limit):
    extra = max(limit - len(w), 0)
    times = [1] * len(w)
    for _ in range(extra):
        times[rng.randrange(len(w))] += 1
    return "".join(c * t for c, t in zip(w, times))


if kind == "yes":
    w = word_of(max(n // 2, 1))
    t = stretch(w, n)
elif kind in ("drop", "add", "swap"):
    w = word_of(max(n // 2, 1))
    t = stretch(w, n)
    p = rng.randrange(len(t))
    if kind == "drop":
        t = t[:p] + t[p + 1:] or "a"
    elif kind == "add":
        t = t[:p] + rng.choice(letters + "z") + t[p:]
    else:
        t = t[:p] + rng.choice(letters) + t[p + 1:]
elif kind == "short":
    w = word_of(n)
    t = w[:-1] or w
elif kind == "tail":
    w = "a" * (n // 2) + "bb"
    t = "a" * (n - 1) + "b"
elif kind == "same":
    w = "a" * (n // 2 or 1)
    t = "a" * rng.randint(max(len(w) - 1, 1), n)
else:
    w = word_of(rng.randint(1, n))
    t = word_of(n)
print(w[:100000])
print(t[:100000])
