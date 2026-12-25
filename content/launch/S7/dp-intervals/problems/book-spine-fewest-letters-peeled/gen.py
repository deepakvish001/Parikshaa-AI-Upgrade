import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n k [mode]. Modes: planted (a mirrored row with a few stray letters), halves (a block of
# a then a block of b), cycle (abc repeated), shifted (a mirrored row moved one letter round).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])

n, k = A[1], A[2]
s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(n))
if MODE == "planted":
    stray = 20
    half = s[: (n - stray) // 2]
    row = list(half + half[::-1])
    while len(row) < n:
        row.insert(rng.randint(0, len(row)), rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]))
    s = "".join(row)
elif MODE == "halves":
    at = n // 2 - rng.randint(1, n // 8)
    s = "a" * at + "b" * (n - at)
elif MODE == "cycle":
    s = ("abc" * n)[:n]
elif MODE == "shifted":
    half = s[: n // 2]
    row = (half + half[::-1] + "a")[:n]
    s = row[-1] + row[:-1]
print(s)
