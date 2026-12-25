import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(length, letters):
    return "".join(rng.choice(letters) for _ in range(length))


if kind == "two":
    s, t = word(n, "ab"), word(m, "ab")
elif kind == "three":
    s, t = word(n, "abc"), word(m, "abc")
elif kind == "many":
    s, t = word(n, abc), word(m, abc)
elif kind == "same":
    s = word(n, "ab")
    t = s[:m]
elif kind == "inside":
    s = word(n, "abc")
    t = word(max(0, m - n), "abc") + s
elif kind == "aaa":
    s, t = "a" * n, "a" * m
elif kind == "spot":
    s = list("a" * n)
    for _ in range(rng.randint(1, 3)):
        s[rng.randrange(n)] = "b"
    s, t = "".join(s), "a" * m
elif kind == "period":
    unit = word(rng.randint(1, 4), "ab")
    s = (unit * n)[:n]
    t = (unit * m)[1:m + 1] or "a"
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < max(n, m) + 7:
        a, b = b, b + a
    s, t = b[:n], b[5:5 + m]
elif kind == "morse":
    w = "".join("ab"[bin(i).count("1") % 2] for i in range(max(n, m) + 9))
    s, t = w[:n], w[7:7 + m]
elif kind == "double":
    half = word(n // 2, "abc")
    s, t = (half + half + "a" * n)[:n], word(m, "abc")
elif kind == "patch":
    t = word(m, "ab")
    s = ""
    while len(s) < n:
        i = rng.randrange(m)
        s += t[i:i + rng.randint(5, 40)]
    s = s[:n]
else:
    s, t = word(n, "ab"), word(m, "c")
print(s)
print(t)
