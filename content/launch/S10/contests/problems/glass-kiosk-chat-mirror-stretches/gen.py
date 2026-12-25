import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
selfs = "ilovwx"
pairs = ["bd", "db", "pq", "qp"]


def safe(half, mid):
    left, right = [], []
    for _ in range(half):
        if rng.random() < 0.5:
            c = rng.choice(selfs)
            left.append(c)
            right.append(c)
        else:
            a, b = rng.choice(pairs)
            left.append(a)
            right.append(b)
    return "".join(left) + mid + "".join(reversed(right))


if kind == "mixed":
    s = "".join(rng.choice("bdpqoxaz") for _ in range(n))
elif kind == "tiny":
    letters = rng.choice(["bd", "bdo", "pqx", "oa", "bb", "dbz"])
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "built":
    s = ""
    while len(s) < n:
        s += safe(rng.randint(0, 6), rng.choice(["", "o", "b", "a", "x"]))
    s = s[:n]
elif kind == "same":
    s = rng.choice("ovxbam") * n
elif kind == "all":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
elif kind == "solid":
    s = "o" * n
elif kind == "bd":
    s = ("bd" * n)[:n]
elif kind == "bod":
    s = ("bod" * n)[:n]
elif kind == "huge":
    s = safe(n // 2, "v" if n % 2 else "")
elif kind == "blocks":
    block = safe(500, "w")
    s = (block * (n // len(block) + 1))[:n]
elif kind == "badmid":
    s = safe(n // 2, "a")
else:
    s = ("b" * (n // 2)) + ("d" * (n - n // 2))
print(s)
