import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
letters = "abcdefghijklmnopqrstuvwxyz"
def word(alpha, k):
    return "".join(rng.choice(alpha) for _ in range(k))
n = rng.randint(2, 14)
if kind == "two":
    s = word("ab", n)
elif kind == "three":
    s = word("abc", n)
elif kind == "same":
    s = rng.choice(letters) * n
elif kind == "period":
    s = (word("abc", rng.randint(2, 3)) * 14)[:n + 3]
elif kind == "mirror":
    h = word("abc", rng.randint(2, 6))
    s = h + h[::-1]
elif kind == "distinct":
    s = "".join(rng.sample(letters, n))
elif kind == "few":
    s = word("ab", 1000)
elif kind == "all":
    s = word(letters, 1000)
elif kind == "long_same":
    s = "z" * 1000
elif kind == "long_period":
    s = (word(letters, 7) * 200)[:1000]
else:
    s = (letters * 40)[:1000]
print(s)
