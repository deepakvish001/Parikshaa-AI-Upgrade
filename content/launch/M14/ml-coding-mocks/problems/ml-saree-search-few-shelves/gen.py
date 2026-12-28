import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, c, d, ops, asks, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a, b = (c, d) if full else (rng.randint(1, c), rng.randint(1, d))
    n = ops if full else rng.randint(2, ops)
    top = 99 if full else 2 if kind == "tie" else 9
    names = rng.sample(range(1, 10 ** 9), n) if full else rng.sample(range(1, 200), max(2, n // 3))

    def vector(spread=top):
        return " ".join(str(rng.randint(-spread, spread)) for _ in range(b))

    out.append("%d %d %d" % (a, b, n))
    heart = [[rng.randint(-60, 60) if full else rng.randint(-top, top) for _ in range(b)] for _ in range(a)]
    out += [" ".join(map(str, row)) for row in heart]
    asked = 0
    for j in range(n):
        if full:
            what = "A" if j < n - 2 * asks else rng.choice("SR") if (j - n) % 2 else "D"
        else:
            what = rng.choice("AAADDSR" if kind == "leave" else "AAAASRD")
        if j == n - 1 or (not full and asked >= asks):
            what = "S" if j == n - 1 else rng.choice("AD")
        name = names[j % (n - 2 * asks)] if full else rng.choice(names)
        if what == "A":
            if full:
                body = " ".join(str(max(-99, min(99, round(v + rng.gauss(0, 25))))) for v in rng.choice(heart))
            else:
                body = vector()
            out.append("A %d %s" % (name, body))
        elif what == "D":
            out.append("D %d" % name)
        else:
            asked += 1
            k = rng.randint(1, 100 if full else 5)
            probe = rng.randint(1, min(a, 12) if full else a)
            out.append("%s %d %d %s" % (what, k, probe, vector(60 if full else top)))
print("\n".join(out))
