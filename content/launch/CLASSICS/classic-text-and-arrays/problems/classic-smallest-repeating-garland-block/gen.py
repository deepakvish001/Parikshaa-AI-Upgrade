import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def word(m, k):
    return "".join(rng.choice(letters[:k]) for _ in range(m))
divs = [d for d in range(1, n) if n % d == 0]
if kind == "random":
    s = word(n, 2)
elif kind == "same":
    s = "a" * n
elif kind == "repeat":
    d = rng.choice(divs) if divs else n
    s = word(d, 3) * (n // d)
elif kind == "broken":
    d = rng.choice(divs) if divs else n
    s = word(d, 2) * (n // d)
    i = rng.randrange(n)
    s = s[:i] + ("c") + s[i + 1:]
elif kind == "cut":
    d = max(2, n // 3 + 1)
    s = (word(d, 2) * (n // d + 2))[:n]
elif kind == "lastbad":
    s = "a" * (n - 1) + "b"
elif kind == "half":
    s = word(n // 2, 26)
    s = (s + s + "z" * n)[:n]
elif kind == "long":
    s = ("a" * (n // 2 - 1) + "b") * 2
else:
    d = rng.choice(divs[-3:]) if divs else n
    s = word(d, 26) * (n // d)
print(s)
