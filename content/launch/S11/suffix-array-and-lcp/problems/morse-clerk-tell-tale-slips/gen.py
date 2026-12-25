import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))


if kind == "all":
    s = "a" * n
elif kind == "frame":
    s = ("b" + "a" * n)[: n - 1] + "c" if n > 1 else "a"
elif kind == "period":
    p = word(rng.randint(2, 4), "abc")
    s = (p * n)[:n]
elif kind == "lastnew":
    s = word(n - 1, "ab") + "z"
elif kind == "twice":
    h = word(n // 2, "abc")
    s = (h + "d" + h + "e")[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
elif kind == "distinct":
    s = "".join(rng.sample(abc, min(n, 26)))
elif kind == "pal":
    h = word((n + 1) // 2, "abc")
    s = (h + h[::-1])[:n]
else:
    s = word(n, abc[: {"two": 2, "three": 3, "big": 26}[kind]])
print(s)
