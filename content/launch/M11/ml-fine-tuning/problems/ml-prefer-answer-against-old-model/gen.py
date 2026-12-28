import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, L, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wild")
    a = n if full else rng.randint(1, n)
    b = L if full else rng.randint(1, L)
    beta = rng.randint(200, 500) / 100 if kind in ("wild", "steep") else rng.choice([0.05, 0.1, 0.2, 0.5, 1, 1.25, 2])
    out.append("%d %d %.2f" % (a, b, beta))
    for _ in range(a):
        for side in range(2):
            ask = rng.randint(0, b // 2)
            end = rng.randint(ask, b)
            if kind == "empty" and rng.random() < 0.4:
                end = ask
            lean = rng.choice([-1, 1]) if full else 0
            mask, new, old = [], [], []
            for j in range(b):
                on = 1 if ask <= j < end else 0
                mask.append(on)
                if not on:
                    x, y = rng.randint(0, 3000), rng.randint(0, 3000)
                elif kind in ("wild", "steep"):
                    x, y = rng.randint(0, 3000), rng.randint(0, 3000)
                    if lean * (x - y) < 0:
                        x, y = y, x
                else:
                    y = rng.randint(0, 400)
                    x = max(0, y + rng.randint(-60, 60)) if kind != "same" else y
                new.append("%.2f" % (0.0 - x / 100 if x else 0.0))
                old.append("%.2f" % (0.0 - y / 100 if y else 0.0))
            out += [" ".join(map(str, mask)), " ".join(new), " ".join(old)]
print("\n".join(out))
