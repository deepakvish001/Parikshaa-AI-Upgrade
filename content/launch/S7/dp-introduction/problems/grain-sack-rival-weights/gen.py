import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n lo hi d [mode]. Modes: steps (weights are exactly d apart), middle (in
# each group of three weights the middle one earns the most, but less than the two ends
# together).
n, lo, hi, d = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else "random"
if mode == "steps":
    marks = list(range(lo, hi + 1, d))
    w = [rng.choice(marks) for _ in range(n)]
elif mode == "middle":
    w = []
    start = max(lo, hi // 2)
    while len(w) + 10 <= n and start + 2 * d <= hi:
        w += [start] * 3 + [start + d] * 4 + [start + 2 * d] * 3
        start += 4 * d + 1
    w += [lo] * (n - len(w))
    rng.shuffle(w)
else:
    w = arr(n, lo, hi)
print(n, d)
print(*w)
