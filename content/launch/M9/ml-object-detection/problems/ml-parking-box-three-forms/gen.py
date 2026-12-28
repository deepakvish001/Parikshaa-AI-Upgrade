import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
forms = ["corners", "centre", "corner_size"]
out = [str(t)]
for case in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    have, want = forms[case % 3], forms[case // 3 % 3]
    if kind in ("small", "flip"):
        W, H = rng.randint(3, 12), rng.randint(3, 12)
    else:
        W, H = rng.randint(200, 4000), rng.randint(200, 4000)
    out.append("%d %s %s %d %d" % (m, have, want, W, H))
    for _ in range(m):
        if kind in ("small", "flip"):
            x, y = rng.randint(-8, 28) / 2, rng.randint(-8, 28) / 2
            lo = -8 if kind == "flip" else 0
            w, h = rng.randint(lo, 16) / 2, rng.randint(lo, 16) / 2
        else:
            x, y = round(rng.uniform(-300, W + 100), 2), round(rng.uniform(-300, H + 100), 2)
            w, h = round(rng.uniform(0, 600), 2), round(rng.uniform(0, 600), 2)
        if have == "corners":
            w, h = x + w, y + h
        out.append("%.2f %.2f %.2f %.2f" % (x, y, w, h))
print("\n".join(out))
