import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "trap":
    h = q // 2
    s = "a" * h
    s += ("b<" * q)[:q - h]
elif kind == "trapz":
    h = q * 3 // 5
    s = "a" * h
    while len(s) < q:
        s += rng.choice("bcdz") + "<"
    s = s[:q]
elif kind == "same":
    s = "a" * q
elif kind == "wipe":
    s = ""
    while len(s) < q:
        x = rng.randint(1, max(2, q // 10))
        s += "".join(rng.choice("ab") for _ in range(x)) + "<" * rng.randint(1, x + 2)
    s = s[:q]
elif kind == "period":
    u = rng.choice(["aab", "abab", "aabaa", "abacaba"])
    out = []
    size = 0
    for _ in range(q):
        r = rng.random()
        if r < 0.15:
            out.append("<")
            size = max(0, size - 1)
        else:
            out.append(u[size % len(u)] if r < 0.92 else rng.choice("abc"))
            size += 1
    s = "".join(out)
else:
    pool = {"two": "aaabb<<", "three": "abc<", "many": "abcdefghijklmnopqrstuvwxyz<<<", "back": "ab<<<", "one": "aaab<"}[kind]
    s = "".join(rng.choice(pool) for _ in range(q))
print(s)
