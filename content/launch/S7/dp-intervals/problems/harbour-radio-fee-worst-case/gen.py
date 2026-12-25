import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n top [mode]. Modes: equal (every fee top), rising, falling (sorted fees), dearmiddle
# (middle boats cost top, the rest little), cheapends (only the two end boats are cheap), dearhalf
# (the upper half is dear).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
print(n)
f = arr(n, 1, top)
if MODE == "equal":
    f = [top] * n
elif MODE == "rising":
    f.sort()
elif MODE == "falling":
    f.sort(reverse=True)
elif MODE == "dearmiddle":
    f = [top if n // 3 <= i < 2 * n // 3 else rng.randint(1, 20) for i in range(n)]
elif MODE == "cheapends":
    f = arr(n, top // 2, top)
    f[0] = f[n - 1] = 1
elif MODE == "dearhalf":
    f = [rng.randint(top // 2, top) if i >= n // 2 else rng.randint(1, 50) for i in range(n)]
print(*f)
