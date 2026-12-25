import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n k top [mode]. Modes: nested (colours that wrap each other), alternate (ababab),
# deara (colour a costs top, the rest cost little), unit (every coat costs 1), ends (long stretch of
# mixed colours between repeated a).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top = A[1], A[2], A[3]
s = "".join(rng.choice("abcde"[:k]) for _ in range(n))
w = arr(5, 1, top)
if MODE == "nested":
    half = "".join(rng.choice("abcde"[:k]) * rng.randint(1, 3) for _ in range(n))[: n // 2]
    s = (half + half[::-1] + "a")[:n]
elif MODE == "alternate":
    s = ("ab" * n)[:n]
    w = [top, top - 1, 1, 1, 1]
elif MODE == "deara":
    w = [top] + arr(4, 1, 5)
elif MODE == "unit":
    w = [1] * 5
elif MODE == "ends":
    s = "".join("a" if i % 3 == 0 else rng.choice("bcde") for i in range(n))
    w = [top, top // 2, top // 2, top // 2, top // 2]
print(s)
print(*w)
