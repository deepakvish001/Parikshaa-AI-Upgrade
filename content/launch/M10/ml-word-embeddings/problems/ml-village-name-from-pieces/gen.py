import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V0, B0, d0, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    V = V0 if full else rng.randint(2, V0)
    B = B0 if full else rng.randint(1, B0)
    d = d0 if full else rng.randint(1, d0)
    Q = V0 if full else rng.randint(1, V0 + 2)
    lo = rng.randint(1, 5)
    hi = rng.randint(lo, min(8, lo + 3))
    longest = 6
    top = 9
    letters = "abc"
    if full:
        lo, hi, longest, letters = 3, 6, 30, "abdeghiklmnprstuv"
    if kind == "repeat":
        letters, lo, longest = "ab", rng.randint(1, 2), 9
        hi = lo + 1
    if kind == "short":
        lo, hi, longest = rng.randint(4, 7), 8, 4
    if kind == "zero":
        top, d = 1, rng.randint(1, 2)

    def word():
        return "".join(rng.choice(letters) for _ in range(rng.randint(12 if full else 1, longest)))

    names = []
    while len(names) < V:
        w = word()
        if w not in names:
            names.append(w)
        elif rng.random() < 0.3:
            longest = min(30, longest + 1)
    row = lambda: " ".join(str(rng.randint(-top, top)) for _ in range(d))
    out.append("%d %d %d %d %d" % (V, B, d, lo, hi))
    out += [w + " " + row() for w in names]
    out += [row() for _ in range(B)]
    asked = [rng.choice(names) if rng.random() < 0.4 else word() for _ in range(Q)]
    out += [str(Q), " ".join(asked)]
print("\n".join(out))
