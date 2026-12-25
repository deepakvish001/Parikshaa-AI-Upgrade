import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
mate = list(letters)


def pair(x, y):
    i, j = letters.index(x), letters.index(y)
    mate[i], mate[j] = y, x


if kind in ("pairs", "blocks", "noself", "mirror"):
    pair("a", "b")
if kind == "noself":
    pair("c", "d")
if kind == "mirror":
    pair("d", "e")
if kind == "identity" or kind == "same":
    s = [rng.choice("ab") for _ in range(n)] if kind == "identity" else ["a"] * n
elif kind == "pairs":
    s = [rng.choice("abc") for _ in range(n)]
elif kind == "noself":
    s = [rng.choice("abcd") for _ in range(n)]
elif kind == "blocks":
    s = []
    while len(s) < n:
        k = rng.randint(1, max(1, n // 4))
        s += ["a"] * k + [rng.choice("bbc")] * k
    s = s[:n]
elif kind == "mirror":
    half = [rng.choice("abcde") for _ in range((n + 1) // 2)]
    s = half + [mate[letters.index(x)] for x in reversed(half[: n // 2])]
    for _ in range(rng.randint(0, 2)):
        s[rng.randrange(n)] = rng.choice("abcde")
else:
    s = [rng.choice("abc") for _ in range(n)]
    pair("a", "c")
print(n, q)
print("".join(s))
print("".join(mate))
for i in range(q):
    if i % 3 == 0:
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(max(1, n - n // 20), n)
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(l, r)
