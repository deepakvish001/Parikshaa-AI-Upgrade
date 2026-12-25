import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n span top [mode]. Modes: upstream (start at the far end, all against the current),
# downstream (start at 0), heavybehind (huge rates below the start, tiny above), zigzag (clusters on
# both sides at growing distances), maxrate (every rate top, start in the middle).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, span, top = A[1], A[2], A[3]
x = sorted(rng.sample(range(span + 1), n))
s = rng.randint(0, span)
r = arr(n, 1, top)
if MODE == "upstream":
    s = span
elif MODE == "downstream":
    s = 0
elif MODE == "heavybehind":
    s = span // 2
    r = [rng.randint(top // 2, top) if v < s else rng.randint(1, 2) for v in x]
elif MODE == "zigzag":
    s = span // 2
    near = list(range(s - 40, s + 41))
    far = rng.sample(range(0, s - 2000), (n - len(near)) // 2)
    far += rng.sample(range(s + 2000, span + 1), n - len(near) - len(far))
    x = sorted(near + far)
    r = [top if abs(v - s) > 2000 else 1 for v in x]
elif MODE == "maxrate":
    s = span // 2
    r = [top] * n
print(n, s)
print(*x)
print(*r)
