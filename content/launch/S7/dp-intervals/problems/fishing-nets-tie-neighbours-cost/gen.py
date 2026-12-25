import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n top [mode]. Modes: equal (every net top), peaks (heavy, heavier, heavy repeated),
# rising (sorted), bigmiddle (one heavy net among light ones), valley (heavy at both ends).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
print(n)
w = arr(n, 1, top)
if MODE == "equal":
    w = [top] * n
elif MODE == "peaks":
    w = [(top * 3 // 4, top, top * 3 // 4, 1)[i % 4] for i in range(n)]
elif MODE == "rising":
    w.sort()
elif MODE == "bigmiddle":
    w = arr(n, 1, 5)
    w[n // 2] = top
elif MODE == "valley":
    w = [abs(2 * i - n) * top // n + 1 for i in range(n)]
    w = [min(top, v) for v in w]
print(*w)
