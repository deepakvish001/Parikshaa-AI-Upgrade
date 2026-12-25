import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, 4)
if kind == "random":
    s = "".join(rng.choice("ESH") for _ in range(n))
elif kind == "mostly_skip":
    s = "".join(rng.choice("SSSSSHE") for _ in range(n))
    k = rng.randint(2, 6)
elif kind == "holidays":
    s = "".join(rng.choice("HHHSSE") for _ in range(n))
elif kind == "no_meal":
    s = "".join(rng.choice("SH") for _ in range(n))
    k = rng.randint(1, max(1, n // 2))
elif kind == "all_skip":
    s = "S" * n
    k = rng.choice([n, max(1, n - 1), 1])
elif kind == "exact":
    k = rng.randint(2, 3)
    parts, size = [], 0
    while size < n:
        want = k + rng.choice([-1, 0, 0, 1])
        p = ["S"] * want + ["H"] * rng.randint(0, 2)
        rng.shuffle(p)
        parts.append("".join(p))
        size += len(p) + 1
    s = "E".join(parts)[:n]
    n = len(s)
elif kind == "alternate":
    s = ("SH" * n)[:n]
    k = n // 2
elif kind == "long_parts":
    size = (n - 4) // 5
    k = size // 2
    s = "E".join("".join(rng.choice("SSH") for _ in range(size)) for _ in range(5))
    n = len(s)
elif kind == "shut":
    s = "H" * (n - 1) + "S"
    k = 1
print(n, k)
print(s)
