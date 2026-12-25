import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
letters = {"mix": "FFTD", "walls": "FFFFD", "toggle": "DDDFT", "turns": "TTFD", "noD": "FT", "onlyD": "D"}
if kind == "line":
    s = ("FD" * m)[:m]
elif kind == "there_back":
    s = ("F" * (n - 1) + "D" + "F" * (n - 1) + "D") * (m // (2 * n) + 1)
    s = s[:m]
else:
    s = "".join(rng.choice(letters[kind]) for _ in range(m))
print(n)
print(s)
