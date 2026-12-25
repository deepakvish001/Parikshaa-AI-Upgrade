import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, mode = A[1], A[2], A[3]
h = arr(n, 1, hi)
if mode == "zig":
    # very short and very tall trees take turns
    h = [rng.randint(1, 1000) if i % 2 else hi - rng.randint(0, 1000) for i in range(n)]
elif mode == "late":
    # short trees first, then every new tree is taller than all before it
    h = sorted(h[: n // 2], reverse=True) + sorted(rng.randint(hi, 1000000000) for _ in range(n - n // 2))
elif mode == "up":
    h.sort()
elif mode == "down":
    h.sort(reverse=True)
print(n)
print(*h)
