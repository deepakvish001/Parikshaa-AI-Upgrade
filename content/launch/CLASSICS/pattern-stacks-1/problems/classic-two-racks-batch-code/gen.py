import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def word(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))
k = rng.randint(1, n + m)
if kind == "random":
    a, b = word(n, "0123456789"), word(m, "0123456789")
elif kind == "two":
    a, b = word(n, "67"), word(m, "67")
elif kind == "zeros":
    a, b = word(n, "0001"), word(m, "0002")
elif kind == "same":
    a = word(n, "565")
    b = a[:m] if m <= n else a + word(m - n, "56")
elif kind == "equal":
    a, b = "7" * n, "7" * m
elif kind == "prefix":
    a = ("6" * n)[: n - 1] + "7"
    b = ("6" * m)[: m - 1] + "8"
elif kind == "up":
    a, b = "".join(sorted(word(n, "0123456789"))), "".join(sorted(word(m, "0123456789")))
else:
    a, b = ("9190" * n)[:n], ("9091" * m)[:m]
if A[0] >= 40:
    k = min(n + m, max(1, (n + m) * (2 + A[0] % 3) // 4))
    if kind == "equal":
        k = (n + m) // 2
print(k)
print(a)
print(b)
