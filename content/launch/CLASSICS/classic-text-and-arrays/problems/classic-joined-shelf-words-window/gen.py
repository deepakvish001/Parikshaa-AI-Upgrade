import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, L, kind = A[1], A[2], A[3], A[4]
def rand(m, a):
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:a]) for _ in range(m))
if kind == "random":
    words = [rand(L, 2) for _ in range(k)]
    s = rand(n, 2)
elif kind == "planted":
    words = [rand(L, 2) for _ in range(k)]
    s = rand(rng.randint(0, 3), 2)
    while len(s) < n:
        order = words[:]
        rng.shuffle(order)
        s += "".join(order)
        if rng.random() < 0.5:
            s += rand(rng.randint(1, L), 3)
    s = s[:n]
elif kind == "dup":
    base = [rand(L, 3) for _ in range(2)]
    words = [base[0] if rng.random() < 0.7 else base[1] for _ in range(k)]
    s = "".join(rng.choice(base) for _ in range(n // L + 1))[:n]
elif kind == "same":
    words = ["a" * L] * k
    s = "a" * n
elif kind == "foreign":
    words = [rand(L, 2) for _ in range(k)]
    bad = "z" * L
    s = ""
    while len(s) < n:
        i = rng.randrange(k)
        s += "".join(words[:i]) + bad + "".join(words[i:])
    s = s[:n]
elif kind == "broken":
    words = ["a" * L] * (k - 1) + ["b" * L]
    s = "a" * n
else:
    words = ["a" * L] * (k - 1) + ["b" * L]
    s = ""
    while len(s) < n:
        s += "a" * (L * (k - 1)) + "b" * L
    s = s[:n]
print(s)
print(k, L)
print(*words)
