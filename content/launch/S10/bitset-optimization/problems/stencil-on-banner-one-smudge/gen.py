import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = A[3]
letters = "abcdefghijklmnopqrstuvwxyz"


def hole(c, extra):
    pool = sorted(set([c] + rng.sample(letters[:extra + 1], rng.randint(0, extra))))
    rng.shuffle(pool)
    return "".join(pool)


if kind == "random":
    s = "".join(rng.choice("abc") for _ in range(n))
    holes = ["".join(rng.sample("abc", rng.randint(1, 2))) for _ in range(m)]
elif kind == "planted":
    base = "".join(rng.choice("abcd") for _ in range(m))
    s = list((base * (n // m + 1))[:n])
    for _ in range(max(1, n // max(1, 2 * m))):
        s[rng.randrange(n)] = rng.choice("abcde")
    s = "".join(s)
    holes = [hole(c, 0) for c in base]
elif kind == "wide":
    s = "".join(rng.choice("abcde") for _ in range(n))
    k = min(5, 50000 // m)
    holes = []
    for j in range(m):
        pool = rng.sample("abcde", max(1, min(k, rng.randint(3, 5))))
        holes.append("".join(pool))
elif kind == "same":
    s = "a" * n
    holes = ["a"] * m
elif kind == "onebad":
    s = "a" * n
    holes = ["a"] * m
    holes[rng.randrange(m)] = "b"
elif kind == "end":
    s = "c" * (n - m) + "a" * m
    holes = ["ab"] * m
elif kind == "tail":
    s = "a" * n
    holes = ["a"] * (m - 2) + ["b", "b"]
elif kind == "full":
    s = "".join(rng.choice("abcdefghij") for _ in range(n))
    holes = ["abcdefghij"[: 5] for _ in range(m)]
    holes = ["".join(rng.sample("abcdefghij", 5)) for _ in range(m)]
else:
    s = "".join(rng.choice(letters) for _ in range(n))
    holes = [hole(rng.choice(letters), 2) for _ in range(m)]
print(s)
print(m)
for h in holes:
    print(h)
