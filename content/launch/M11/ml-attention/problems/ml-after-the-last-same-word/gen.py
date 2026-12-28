import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, words, longest, s, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "far", "vote", "zipf"):
        w, top, many = words, longest, s
    else:
        w, top, many = rng.randint(1, words), rng.randint(1, longest), rng.randint(1, s)
    out.append("%d %d %d" % (w, top, many))
    for _ in range(many):
        n = top if kind in ("full", "far", "vote", "zipf") else rng.randint(1, top)
        if kind == "far":
            old = rng.randrange(w)
            rest = [x for x in range(w) if x != old]
            text = [rng.choice(rest) for _ in range(n)]
            text[0] = text[-1] = old
        elif kind == "vote":
            text = []
            for i in range(n):
                near = i >= n - 6
                text.append(0 if i % 2 == 0 else rng.randrange(1, w) if near else 1)
        elif kind == "zipf":
            text = [min(w - 1, int(rng.expovariate(0.15))) for _ in range(n)]
        elif kind == "runs":
            text = []
            while len(text) < n:
                text += [rng.randrange(w)] * rng.randint(1, 3)
            text = text[:n]
        else:
            text = [rng.randrange(w) for _ in range(n)]
        out.append("%d %s" % (n, " ".join(map(str, text))))
print("\n".join(out))
