import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
kind, size = A[1], A[2]
abc = string.ascii_lowercase


def keys(pool, lo=1):
    k = rng.randint(min(lo, len(pool)), len(pool))
    return "".join(rng.sample(pool, k))


def word(pool, n):
    return "".join(rng.choice(pool) for _ in range(n))


while True:
    if kind in ("two", "three", "free"):
        pool = "ab" if kind == "two" else "abc"
        a = word(pool, rng.randint(2, size))
        b = word(pool, rng.randint(2, size))
        x = keys(pool, 2 if kind == "free" else 1)
        y = keys(pool, 2 if kind == "free" else 1)
    elif kind == "long":
        pool = "ab"
        a = word(pool, size)
        b = word(pool, size)
        x = keys(pool)
        y = keys(pool)
    elif kind == "border":
        base = word("ab", rng.randint(1, 3))
        a = (base * size)[:rng.randint(2, size)] + rng.choice("abc")
        b = (base * size)[:rng.randint(1, size)] + rng.choice("cab")
        x = keys("abc", 2)
        y = keys("abc", 1)
    elif kind == "forced":
        a = "a" * size
        b = "b" * rng.randint(1, size)
        x = y = "a"
    elif kind == "forcedraju":
        a = "b"
        b = "a" * size
        x = y = "a"
    elif kind == "full":
        a = "a" * (size - 1) + "b"
        b = "c" * (size - 1) + "d"
        x = abc
        y = abc[::-1]
    elif kind == "rich":
        a = "a" * (size - 1) + "b"
        b = "c" + "a" * (size - 2)
        x = abc
        y = abc
    elif kind == "period":
        a = ("ab" * size)[:size]
        b = ("ba" * size)[:size - 1] + "b"
        x = "a"
        y = "b"
    else:
        a = word(abc, size)
        b = word(abc, size)
        x = abc
        y = abc
    if a not in b and b not in a:
        break
    if kind in ("forced", "forcedraju", "period"):
        a, b = a, "c" * 2
        break
print(a)
print(b)
print(x)
print(y)
