import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
letters = "abcdefghijklmnopqrstuvwxyz"


def pick(pool, lo, hi):
    return "".join(rng.sample(pool, rng.randint(lo, min(hi, len(pool)))))


k = rng.randint(0, 3)
if kind == "small":
    m = rng.randint(1, 5)
    n = rng.randint(1, 20)
    rule = [pick("abc", 1, 2) for _ in range(m)]
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "zero":
    k = 0
    m = rng.randint(1, 4)
    n = rng.randint(3, 40)
    rule = [pick("ab", 1, 2) for _ in range(m)]
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "few":
    m = rng.randint(4, 10)
    n = rng.randint(m, 60)
    rule = [pick("ab", 1, 1) for _ in range(m)]
    s = "".join(rng.choice("aaab") for _ in range(n))
elif kind == "short":
    m = rng.randint(3, 8)
    n = rng.randint(1, m)
    rule = [pick("abc", 1, 2) for _ in range(m)]
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "words":
    m = rng.choice([31, 32, 33, 63, 64, 65, 127, 128, 129])
    n = rng.randint(m, 3 * m)
    rule = [pick("ab", 1, 2) if i % 17 == 0 else "a" for i in range(m)]
    s = ["a"] * n
    for _ in range(rng.randint(0, 5)):
        s[rng.randrange(n)] = "b"
    s = "".join(s)
elif kind == "random":
    m, n, k = A[2], 200000, 3
    rule = [pick(letters, 20, 26) for _ in range(m)]
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "solid":
    m, n, k = 5000, 200000, A[2]
    rule = ["a"] * m
    s = "a" * n
elif kind == "sparse":
    m, n, k = 5000, 200000, A[2]
    rule = [pick(letters, 24, 25) if i % 7 == 0 else letters for i in range(m)]
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "slips":
    m, n, k = 5000, 200000, 3
    rule = ["ab"] * m
    s = ["a"] * n
    at = 100
    while at < n:
        s[at] = "z"
        at += rng.choice([1249, 1250, 1666, 1667, 2500, 5000])
    s = "".join(s)
elif kind == "tail":
    m, n, k = 5000, 200000, 3
    rule = ["a"] * (m - 4) + ["b"] * 4
    s = "a" * n
else:
    m, n, k = 1, 200000, A[2]
    rule = ["q"]
    s = "".join(rng.choice("pq") for _ in range(n))
print(m, k)
for position in rule:
    print(position)
print(s)
