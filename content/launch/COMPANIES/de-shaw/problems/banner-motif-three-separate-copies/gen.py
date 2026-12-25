import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(k, a="ab"):
    return "".join(rng.choice(a) for _ in range(k))
if kind == "random":
    s = word(n, "ab")
elif kind == "three":
    s = word(n, "abc")
elif kind == "same":
    s = "a" * n
elif kind == "planted":
    L = rng.randint(1, max(1, n // 3))
    m = word(L)
    room = max(0, n - 3 * L)
    g = rng.randint(0, room)
    s = m + word(g, "abc") + m + word(room - g, "abc") + m
    s = s[:n]
elif kind == "over":
    p = word(rng.randint(1, 3))
    s = (p * n)[:n]
elif kind == "split":
    k = (n - 1) // 2
    s = "a" * k + "b" + "a" * (n - 1 - k)
else:
    L = max(1, n // 5)
    m = word(L, "abcdefgh")
    s = m + "z" * max(0, n - 2 * L) + m
    s = s[:n]
print(s)
