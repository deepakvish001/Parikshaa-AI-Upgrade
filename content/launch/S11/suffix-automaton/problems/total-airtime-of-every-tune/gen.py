import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
abc = "abcdefghijklmnopqrstuvwxyz"
def rand(size, a):
    return "".join(rng.choice(abc[:a]) for _ in range(size))
if kind == "same":
    s = rng.choice("abz") * n
elif kind == "two":
    s = rand(n, 2)
elif kind == "three":
    s = rand(n, 3)
elif kind == "wide":
    s = rand(n, 26)
elif kind == "period":
    base = rand(rng.randint(2, 7), 3)
    s = (base * (n // len(base) + 1))[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
elif kind == "thue":
    s = "".join("ab"[bin(i).count("1") & 1] for i in range(n))
elif kind == "rare":
    s = "".join("b" if rng.random() < 0.05 else "a" for _ in range(n))
elif kind == "holes":
    s, gap = "", 1
    while len(s) < n:
        s += "ab" + "c" * gap
        gap = gap * 2 % 61 + 1
    s = s[:n]
else:
    block = rand(max(1, n // 6), 26)
    s = ""
    while len(s) < n:
        s += block if rng.random() < 0.7 else rand(rng.randint(1, 5), 4)
    s = s[:n]
print(s)
