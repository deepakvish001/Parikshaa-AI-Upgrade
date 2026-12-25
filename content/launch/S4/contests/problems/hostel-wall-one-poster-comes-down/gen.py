import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, k, kind = A[1], A[2], A[3], A[4]
def rect(h=None, w=None):
    h = rng.randint(1, R) if h is None else max(1, min(R, h))
    w = rng.randint(1, C) if w is None else max(1, min(C, w))
    r, c = rng.randint(1, R - h + 1), rng.randint(1, C - w + 1)
    return (r, c, r + h - 1, c + w - 1)
if kind == "rand":
    out = [rect() for _ in range(k)]
elif kind == "small":
    out = [rect(rng.randint(1, max(1, R // 3)), rng.randint(1, max(1, C // 3))) for _ in range(k)]
elif kind == "full":
    out = [(1, 1, R, C) for _ in range(k)]
elif kind == "near":
    out = [(1, 1, R - rng.randint(0, 1) if R > 1 else 1, C - rng.randint(0, 1) if C > 1 else 1) for _ in range(k)]
elif kind == "dots":
    out = [rect(1, 1) for _ in range(k)]
elif kind == "same":
    one = rect()
    out = [one for _ in range(k)]
elif kind == "hidden":
    out = [rect(R - 1, C - 1) if i < 3 else rect(1, rng.randint(1, 3)) for i in range(k)]
    rng.shuffle(out)
elif kind == "nested":
    out = []
    for i in range(k):
        d = i % max(1, (min(R, C) + 1) // 2)
        out.append((1 + d, 1 + d, R - d, C - d))
    rng.shuffle(out)
elif kind == "strips":
    out = []
    for i in range(k):
        if i % 2:
            r = rng.randint(1, R)
            out.append((r, 1, r, C))
        else:
            c = rng.randint(1, C)
            out.append((1, c, R, c))
elif kind == "late":
    out = [(1, 1, max(1, R // 2), C) for _ in range(k - 1)]
    out.append((R, C, R, C))
print(R, C, k)
for p in out:
    print(*p)
