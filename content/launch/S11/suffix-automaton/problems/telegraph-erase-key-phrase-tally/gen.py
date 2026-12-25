import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
abc = "abcdefghijklmnopqrstuvwxyz"
out = []
def rand(a):
    return rng.choice(abc[:a])
if kind == "grow":
    out = [rand(26) for _ in range(n)]
elif kind == "same":
    out = ["a"] * n
    for i in range(n // 2, n):
        if rng.random() < 0.3:
            out[i] = "<"
elif kind == "erasy":
    a = rng.choice([2, 3])
    out = [("<" if rng.random() < 0.45 else rand(a)) for _ in range(n)]
elif kind == "empty":
    out = [("<" if rng.random() < 0.65 else rand(2)) for _ in range(n)]
    out[0] = "<"
elif kind == "comb":
    base = max(1, n // 2)
    out = [rand(2) for _ in range(base)]
    while len(out) < n:
        k = rng.randint(1, 4)
        out += [rand(3) for _ in range(k)] + ["<"] * k
elif kind == "retype":
    out = [rand(3) for _ in range(n // 3)]
    while len(out) < n:
        k = rng.randint(1, max(1, n // 4))
        out += ["<"] * k + [rand(3) for _ in range(k)]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    out = list(y[:n])
    for i in range(n - n // 10, n, 3):
        out[i] = "<"
elif kind == "wide":
    base = n // 2
    out = [rand(26) for _ in range(base)]
    i = 0
    while len(out) < n:
        out += [abc[i % 26], "<"]
        i += 1
else:
    out = [("<" if rng.random() < 0.2 else rand(rng.choice([2, 26]))) for _ in range(n)]
print("".join(out[:n]))
