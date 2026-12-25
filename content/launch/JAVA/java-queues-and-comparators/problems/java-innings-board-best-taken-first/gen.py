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
    elif kind == "onlyadd":
        add = True
    elif kind == "onlytake":
        add = False
    else:
        add = rng.randint(1, 100) <= 55
    if add:
        if kind == "sameruns":
            r, b = 50, rng.randint(1, 3)
        elif kind == "allsame":
            r, b = 0, 1
        elif kind == "max":
            r, b = rng.choice([0, 400]), rng.choice([1, 500])
        elif kind == "anti":
            r, b = rng.randint(0, 3), rng.randint(1, 3)
        elif kind == "small":
            r, b = rng.randint(0, 2), rng.randint(1, 3)
        else:
            r, b = rng.randint(0, 400), rng.randint(1, 500)
        print("add", word(ids[made]), r, b)
        made += 1
    else:
        print("take")
