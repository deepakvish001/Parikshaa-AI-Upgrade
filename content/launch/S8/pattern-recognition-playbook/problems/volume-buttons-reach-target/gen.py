import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed M c a b [mode]. a or b 0: random. Modes: far (s = 0, t = M), wall (one broken level
# on the only way up), top (go past M, then down), halve (from M down to 3), floor (go past 0, then up).

M, c, a, b = A[1], A[2], A[3], A[4]
if a == 0:
    a = rng.randint(1, M)
if b == 0:
    b = rng.randint(1, M)
if len(A) > 5:
    s, t = 0, M
else:
    s, t = rng.randint(0, M), rng.randint(0, M)
mode = A[5] if len(A) > 5 else ""
if mode == "wall":
    print(M, 0, M, a, b, 1)
    print(M // 2)
    sys.exit()
if mode in ("top", "halve", "floor"):
    s, t = {"top": (0, M - 5), "halve": (M, 3), "floor": (5, a - 1)}[mode]
    print(M, s, t, a, b, 0)
    sys.exit()

others = [x for x in range(M + 1) if x != s]
broken = rng.sample(others, min(c, len(others)))
print(M, s, t, a, b, len(broken))
if broken:
    print(*broken)
