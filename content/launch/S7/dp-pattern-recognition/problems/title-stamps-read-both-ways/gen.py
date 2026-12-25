# Args: seed top letters | seed mode. Modes: dear (copy costs a few letters), mirror (blocks then their
# reverses), period (a short word repeated, cheap copy), fresh (long block seen again far later).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    n, a, b = 3000, 10, 11
    if A[1] == "dear":
        s, a, b = "".join(rng.choice("ab") for _ in range(n)), 3, 20
    elif A[1] == "mirror":
        s = ""
        while len(s) < n:
            part = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(5, 60)))
            s += part + part[::-1]
    elif A[1] == "period":
        part = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(5, 9)))
        s, a, b = part * n, 10000, 1
    else:
        part = "".join(rng.choice("abcdefghij") for _ in range(700))
        s = part + "".join(rng.choice("klmnopqrst") for _ in range(1600)) + part[::-1]
    s = s[:n]
    print(s)
    print(a, b)
    sys.exit()

top, letters = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
s = "".join(rng.choice("abcdefghij"[:letters]) for _ in range(n))
if A[0] == 43:
    part = s[:40]
    s = ((part + part[::-1]) * (top // 80 + 1))[:top]
a = rng.randint(1, 20)
b = rng.randint(1, 60)
if A[0] >= 50:
    s, a, b = "a" * top, 10000, 9999
print(s)
print(a, b)
