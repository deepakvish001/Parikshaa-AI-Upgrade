import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        C, H, W, k, s = 1, 160, 250, 32, 1
        H2, W2 = 200, 200
    elif kind == "deep":
        C, H, W, k, s = 3, 100, 133, 24, 1
        H2, W2 = 95, 140
    else:
        C, H, W = rng.randint(1, 3), rng.randint(1, size), rng.randint(1, size)
        k = rng.randint(1, min(H, W, 6))
        s = rng.randint(1, k) if kind != "gaps" else rng.randint(k, k + 3)
        H2, W2 = H, W
        if kind == "small":
            H2, W2 = rng.randint(1, H), rng.randint(1, W)
        elif kind != "same":
            H2, W2 = max(1, H + rng.randint(-2, 3)), max(1, W + rng.randint(-2, 3))
    top = {"tie": 1, "small": 9}.get(kind, 999 if size > 9 else 9)
    ho, wo = (H - k) // s + 1, (W - k) // s + 1
    out.append("%d %d %d %d %d %d %d" % (C, H, W, k, s, H2, W2))
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(W)) for _ in range(C * H)]
    out += [" ".join(str(rng.randint(-9, 9)) for _ in range(wo)) for _ in range(C * ho)]
    out += [" ".join(str(rng.randint(-99, 99)) for _ in range(W2)) for _ in range(C * H2)]
print("\n".join(out))
