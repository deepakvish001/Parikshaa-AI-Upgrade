import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
if kind == "stars":
    print("*a*a*a*a*a*a*a*b")
    print("a" * size)
elif kind == "small":
    s = []
    while len(s) < rng.randint(1, size):
        s += [rng.choice("abc")] * rng.randint(1, 3)
    p = []
    i = 0
    while i < len(s):
        r = rng.random()
        if r < 0.3:
            p.append("*")
            c = s[i]
            while i < len(s) and s[i] == c and rng.random() < 0.8:
                i += 1
        else:
            p.append("?" if r < 0.45 else s[i] if r < 0.95 else "c")
            i += 1
    print("".join(p) or "*")
    print("".join(s))
else:
    s = []
    p = []
    while len(s) < size:
        c = rng.choice("abc")
        k = min(rng.randint(1, 6), size - len(s))
        s += [c] * k
        p.append("*" if rng.random() < 0.6 else c * k)
    print("".join(p)[:1000])
    print("".join(s))
