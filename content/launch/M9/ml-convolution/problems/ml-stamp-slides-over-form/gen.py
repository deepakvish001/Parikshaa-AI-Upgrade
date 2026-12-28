import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    H = n if kind == "full" else rng.randint(1, n)
    W = n if kind == "full" else rng.randint(1, n)
    kh = min(H, k) if kind == "full" else rng.randint(1, min(H, k))
    kw = min(W, k) if kind == "full" else rng.randint(1, min(W, k))
    top = 255 if kind in ("full", "big") else 9
    image = [[rng.randint(0, top) for _ in range(W)] for _ in range(H)]
    kernel = [[rng.randint(-9, 9) for _ in range(kw)] for _ in range(kh)]
    if kind == "even":
        for i in range(kh):
            for j in range(kw):
                kernel[kh - 1 - i][kw - 1 - j] = kernel[i][j]
    if kind == "mirror":
        kernel = [row[:(kw + 1) // 2] + row[:kw // 2][::-1] for row in kernel]
    if kind == "big":
        kernel = [[rng.choice([-9, 9]) for _ in range(kw)] for _ in range(kh)]
    out.append("%d %d %d %d" % (H, W, kh, kw))
    out += [" ".join(map(str, row)) for row in image + kernel]
print("\n".join(out))
