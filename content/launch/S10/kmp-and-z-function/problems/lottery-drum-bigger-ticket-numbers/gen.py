import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def rand(size, letters="0123456789"):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "rand":
    s = rand(n)
elif kind == "two":
    s = rand(n, "12")
elif kind == "same":
    s = rng.choice("0123456789") * n
elif kind == "per":
    size = rng.choice([d for d in range(1, n + 1) if n % d == 0 and d <= max(1, n // 2)] or [n])
    s = rand(size, "012") * (n // size)
elif kind == "almost":
    block = rand(rng.randint(1, 4), "01")
    s = (block * n)[:n - 1] + rng.choice("012")
elif kind == "high":
    s = "9" + "0" * (n - 1)
elif kind == "low":
    s = "0" * (n - 1) + "9"
else:
    s = "5" * (n // 2) + "4" + "5" * (n - n // 2 - 1)
print(n)
print(s)
