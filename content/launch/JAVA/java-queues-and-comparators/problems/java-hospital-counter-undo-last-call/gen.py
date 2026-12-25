import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]


def word(k):
    s = ""
    k += 1
    while k:
        k -= 1
        s = chr(97 + k % 26) + s
        k //= 26
    return s


ids = list(range(q))
rng.shuffle(ids)
print(q)
made = 0
for i in range(q):
    if kind == "anti":
        c = "arrive" if i < q // 2 else "serve"
    elif kind == "noarrive":
        c = rng.choice(["serve", "undo"])
    elif kind == "flip":
        c = "arrive" if i < q // 3 else ("serve" if i % 2 else "undo")
    elif kind == "deep":
        c = "arrive" if i < q // 3 else ("serve" if i < 2 * q // 3 else "undo")
    else:
        c = rng.choice(["arrive", "arrive", "serve", "serve", "undo"])
    if c == "arrive":
        d = 5 if kind == "same" else rng.randint(1, 3 if kind in ("small", "flip") else 100)
        print(c, word(ids[made]), d)
        made += 1
    else:
        print(c)
