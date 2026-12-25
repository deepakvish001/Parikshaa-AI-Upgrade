import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
a, b = rng.choice(["RB", "BR"])
if kind == "random":
    t = [rng.choice("RB") for _ in range(n)]
elif kind == "same":
    t = [a] * n
elif kind == "tie":
    t = [a] * (n // 2) + [b] * (n - n // 2)
    rng.shuffle(t)
elif kind == "zigzag":
    # the lead of one candidate walks between 1 and 2 and never falls to 0
    t = ([a] + [a, b] * n)[:n]
elif kind == "pairs":
    # equal pairs that cancel each other later
    t = ([a, a, b, b] * n)[:n]
elif kind == "tail":
    # the larger colour first, the rarer one at the end
    k = n // 2 + 1 + (rng.randint(0, n // 4) if n > 8 else 0)
    t = [a] * min(k, n) + [b] * (n - k)
elif kind == "few":
    t = [a if rng.random() < 0.9 else b for _ in range(n)]
elif kind == "blocks":
    t = []
    while len(t) < n:
        t += [rng.choice("RB")] * 2 ** rng.randint(0, 5)
    t = t[:n]
print(n, n - bin(n).count("1"))
print("".join(t))
