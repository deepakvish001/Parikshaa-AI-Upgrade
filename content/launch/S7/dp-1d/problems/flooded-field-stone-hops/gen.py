import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, lo, hi, wet = A[1], A[2], A[3], A[4]
# Args: seed n lo hi wet [mode]
# mode 0: each stone is wet with wet percent chance
# mode 1: a flooded gap of hi stones in the middle, so the answer is 0
# mode 2: a flooded gap of hi - 1 stones, the widest that can be crossed
# mode 3: only stones at multiples of lo are dry
mode = A[5] if len(A) > 5 else 0
s = ["#" if rng.randrange(100) < wet else "." for _ in range(n)]
if mode in (1, 2):
    gap = hi - (mode - 1)
    s[n // 2 : n // 2 + gap] = "#" * gap
if mode == 3:
    s = ["." if i % lo == 0 else "#" for i in range(n)]
s[0] = s[-1] = "."
print(lo, hi)
print("".join(s))
