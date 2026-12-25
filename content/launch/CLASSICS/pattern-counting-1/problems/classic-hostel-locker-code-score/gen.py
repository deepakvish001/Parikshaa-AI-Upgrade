import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(k, pool):
    return "".join(rng.choice(pool) for _ in range(k))
if kind == "random":
    s, g = word(n, "0123456789"), word(n, "0123456789")
elif kind == "few":
    s, g = word(n, "012"), word(n, "012")
elif kind == "same":
    s = word(n, "0123456789")
    g = s
elif kind == "shuffle":
    s = word(n, "01234")
    t = list(s)
    rng.shuffle(t)
    g = "".join(t)
elif kind == "heavy":
    s = word(n, "7777773")
    g = word(n, "3333337")
elif kind == "shift":
    s = ("0123456789" * (n // 10 + 1))[:n]
    g = s[1:] + s[:1]
else:
    s = "0" * n
    g = "0" * (n // 2) + "1" * (n - n // 2)
print(s)
print(g)
