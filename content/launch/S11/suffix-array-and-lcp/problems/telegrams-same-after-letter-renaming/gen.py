import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghij"


def word(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))


def renamed(piece):
    return piece.translate(str.maketrans(abc, "".join(rng.sample(abc, 10))))


if kind == "two":
    s = word(n, "ab")
elif kind == "three":
    s = word(n, "abc")
elif kind == "ten":
    s = word(n, abc)
elif kind == "all":
    s = "a" * n
elif kind == "period":
    s = (abc[: rng.randint(2, 10)] * n)[:n]
elif kind == "copies":
    base = word(rng.randint(2, max(2, min(n // 3, 300))), abc[: rng.randint(2, 10)])
    s = ""
    while len(s) < n:
        s += renamed(base)
    s = s[:n]
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice(abc) * rng.randint(1, 6)
    s = s[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
elif kind == "late":
    s = (word(n - 9, "ab") + "cdefghij")[-n:]
else:
    half = word((n + 1) // 2, "abcd")
    s = (half + half[::-1])[:n]
print(s)
