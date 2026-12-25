import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, m, style = A[1], A[2], A[3], A[4]
# Args: seed n d m style. style: flat, walk, big, small, spike (rare jumps), ramp (rises by 1),
# saw (teeth whose height is d or d + 1).
if style in ("spike", "ramp", "saw"):
    print(n, d, m)
    if style == "spike":
        print(*[1000 + d + 1 if rng.randint(1, 50) == 1 else 1000 + rng.randint(0, d) for _ in range(n)])
    elif style == "ramp":
        print(*range(1, n + 1))
    else:
        out = []
        while len(out) < n:
            top = d + rng.randint(0, 1)
            out += [1 + rng.randint(0, 1) * (i % 2) + i for i in range(top)] + [1 + top]
        print(*out[:n])
    sys.exit()
print(n, d, m)
if style == "flat":
    print(*arr(n, 500, 502))
elif style == "walk":
    x, out = 10**6, []
    for _ in range(n):
        x += rng.randint(-3, 3)
        out.append(x)
    print(*out)
else:
    print(*arr(n, 1, style == "big" and 10**9 or 9))
