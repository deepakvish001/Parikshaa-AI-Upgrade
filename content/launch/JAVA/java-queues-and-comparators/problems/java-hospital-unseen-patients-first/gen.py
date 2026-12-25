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
        add = i < q // 2
    elif kind == "onlycall":
        add = False
    else:
        add = rng.randint(1, 100) <= 55
    if add:
        d = rng.randint(1, 5)
        if kind in ("same", "allnull"):
            d = 3
        if kind == "allnull":
            c = "-"
        elif kind == "nonull":
            c = rng.randint(0, 3)
        elif kind in ("zero", "same"):
            c = rng.choice(["-", 0])
        elif kind == "small":
            c = rng.choice(["-", 0, 1, 2])
        elif kind == "max":
            c = rng.choice(["-", 100000, 99999])
        else:
            c = "-" if rng.randint(1, 4) == 1 else rng.randint(0, 100000)
        print("arrive", word(ids[made]), d, c)
        made += 1
    else:
        print("call")
