import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, w, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "thue":
    one = "".join("ab"[bin(i).count("1") % 2] for i in range(2048))
    two = "".join("ba"[bin(i).count("1") % 2] for i in range(2048))
    line = "a" + one
    proof = ""
    while len(proof) + 2049 <= n:
        proof += "a" + rng.choice([two, two, one])
    proof += "a" * (n - len(proof))
    m = len(line)
elif kind == "same":
    line = "a" * m
    t = ["a"] * n
    for _ in range(rng.randint(0, max(1, n // max(2, m)))):
        t[rng.randrange(n)] = "b"
    proof = "".join(t)
elif kind == "planted":
    line = "".join(rng.choice("abc") for _ in range(m))
    t = [rng.choice("abc") for _ in range(n)]
    for _ in range(max(1, 2 * n // m)):
        at = rng.randint(0, n - m)
        t[at:at + m] = line
        for _ in range(rng.randint(0, k + 1)):
            start = rng.randrange(m)
            for q in range(start, min(m, start + rng.randint(1, w + 1))):
                t[at + q] = rng.choice("abc")
    proof = "".join(t)
elif kind == "spread":
    unit = "".join(rng.choice("ab") for _ in range(rng.randint(2, 4)))
    line = (unit * m)[:m]
    t = list((unit * n)[:n])
    for i in range(rng.randrange(3), n, max(2, m // (k + 1))):
        t[i] = "c"
    proof = "".join(t)
else:
    line = "".join(rng.choice("ab") for _ in range(m))
    proof = "".join(rng.choice("ab") for _ in range(n))
print(n, m, k, w)
print(proof)
print(line)
