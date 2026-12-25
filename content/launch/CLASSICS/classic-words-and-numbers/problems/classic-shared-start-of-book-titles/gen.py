import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(length, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(length))
if kind == "long":
    size = 500000 // n
    base = "a" * size
    words = [base] * n
    words[n - 1 if A[0] % 2 else n // 2] = base[:size - 3] + "bbb"
elif kind == "none":
    words = ["a" + word(rng.randint(0, 3)) for _ in range(n)]
    words[rng.randrange(1, n) if n > 1 else 0] = "b" + word(2)
elif kind == "same":
    w = word(rng.randint(1, 4))
    words = [w] * n
else:
    base = word(rng.randint(0, 4) if n < 100 else 3, "abc")
    words = [base + word(rng.randint(0, 3)) or "c" for _ in range(n)]
    if kind == "inside" and n > 2:
        k = rng.randrange(1, n - 1)
        words[k] = words[k][:1] + "z" + words[k][2:]
print(n)
for w in words:
    print(w)
