import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, b, q, kind = A[1], A[2], A[3], A[4]
print(w, b, q)
def name():
    return "".join(rng.choice("abcde") for _ in range(rng.randint(1, 11 if kind == "long" else 4)))
if kind == "absent":
    for i in range(q):
        if i < q // 20:
            print("A", i + 1, name(), rng.randint(1, w))
        else:
            print(rng.choice("FND"), rng.randint(90000, 100000))
elif kind == "last":
    half = min(q // 2, w * b)
    for i in range(q):
        if i < half:
            print("A", i + 1, name(), i // b + 1)
        else:
            print(rng.choice("FN"), rng.randint(max(1, half - 50), half + 50))
else:
    top = max(3, min(100000, w * b + w * b // 2 + 2))
    if kind == "big":
        top = 100000
    seen = []
    for _ in range(q):
        t = rng.choice("AAAADTTSNNFW")
        if kind == "full":
            t = rng.choice("AAAAATSSDW")
        if t == "A":
            i = rng.randint(1, top)
            seen.append(i)
            print("A", i, name(), rng.randint(1, w))
            continue
        if t == "W":
            print("W", rng.randint(1, w))
            continue
        i = rng.choice(seen) if seen and rng.random() < 0.9 else rng.randint(1, top)
        if t == "T":
            print("T", i, rng.randint(1, w))
        elif t == "S":
            print("S", i, rng.choice(seen) if seen else 1)
        else:
            print(t, i)
