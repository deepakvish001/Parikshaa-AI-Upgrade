import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = [rng.choice("LR?") for _ in range(n)]
elif kind == "mostly_free":
    s = [rng.choice("LR?????????") for _ in range(n)]
elif kind == "late_run":
    k = max(1, n // 3)
    side = rng.choice("LR")
    s = ["?"] * (n - k) + [side] * k
elif kind == "all_left":
    s = [rng.choice("LR")] * n
elif kind == "all_free":
    s = ["?"] * n
elif kind == "runs":
    s = []
    while len(s) < n:
        s += [rng.choice("LR?")] * rng.randint(1, max(1, n // 6))
    s = s[:n]
else:
    k = max(1, n // 2)
    s = ["L"] * (n - k) + [rng.choice("?R") for _ in range(k)]
if n <= 100:
    seen = 0
    for i, c in enumerate(s):
        if c == "?":
            seen += 1
            if seen > 10:
                s[i] = rng.choice("LR")
print("".join(s))
