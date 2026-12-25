import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n top [mode]. Modes: zig (huge and tiny faces take turns), ends (both end
# faces are huge, inside is small), slope (faces only grow), plateau (all faces near
# top), valley (one face of 1 in the middle, the rest large).
n, top = A[1], A[2]
mode = A[3] if len(A) > 3 else "random"
if mode == "zig":
    p = [rng.randint(top - 100, top) if i % 2 else rng.randint(1, 10) for i in range(n + 1)]
elif mode == "ends":
    p = [top] + arr(n - 1, 1, 30) + [top]
elif mode == "slope":
    p = sorted(arr(n + 1, 1, top))
elif mode == "plateau":
    p = arr(n + 1, top - 10, top)
elif mode == "valley":
    p = arr(n + 1, top // 2, top)
    p[rng.randint(n // 3, 2 * n // 3)] = 1
else:
    p = arr(n + 1, 1, top)
print(n)
print(*p)
