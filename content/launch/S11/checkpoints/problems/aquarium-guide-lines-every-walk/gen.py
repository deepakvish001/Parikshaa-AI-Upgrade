import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = [rng.choice("ab.") for _ in range(n)]
elif kind == "wide":
    s = [rng.choice("abcdefghijklmnopqrstuvwxyz.") for _ in range(n)]
elif kind == "sparse":
    s = ["."] * n
    for _ in range(max(1, n // 10)):
        s[rng.randrange(n)] = rng.choice("ab")
elif kind == "full":
    s = [rng.choice("abc") for _ in range(n)]
elif kind == "same":
    s = ["m"] * n
elif kind == "alt":
    s = ["ab"[i % 2] for i in range(n)]
elif kind == "gaps":
    s = ["a" if i % 3 == 0 else "." for i in range(n)]
elif kind == "ends":
    s = ["."] * n
    s[0] = "q"
    s[-1] = "q"
elif kind == "blocks":
    s = []
    while len(s) < n:
        s += [rng.choice("ab.")] * rng.randint(1, max(1, n // 5))
    s = s[:n]
else:
    s = ["."] * n
print(n)
print("".join(s))
