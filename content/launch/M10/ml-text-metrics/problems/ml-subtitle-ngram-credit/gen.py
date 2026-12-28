import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, q, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
words = ["na", "re", "my", "boat", "sings", "low", "moon", "at", "night", "home", "we", "row"]
if kind in ("two", "repeat"):
    words = words[:2]
if kind in ("full", "long"):
    words = ["".join(rng.choice("aeiklmnrst") for _ in range(rng.randint(2, 4))) for _ in range(300 if kind == "full" else 3)]


def change(ws):
    out = []
    for w in ws:
        x = rng.random()
        if x < 0.08:
            continue
        if x < 0.16:
            w = rng.choice(words)
        out.append(w)
        if x > 0.93:
            out.append(rng.choice(words))
    return out


def show(ws):
    return " ".join([str(len(ws))] + ws)


out = [str(t)]
big = kind in ("full", "long")
for _ in range(t):
    lines = s if big else rng.randint(1, s)
    out.append("%d %d" % (lines, rng.randint(3, 5) if big else rng.randint(1, 4)))
    for _ in range(lines):
        refs = [[rng.choice(words) for _ in range(m if big else rng.randint(1, m))]]
        for _ in range((q if big else rng.randint(1, q)) - 1):
            refs.append((change(refs[0]) or ["na"])[:20000])
        cand = change(rng.choice(refs))
        if kind == "repeat" and rng.random() < 0.6:
            cand = [rng.choice(words)] * rng.randint(1, m)
        if kind == "short":
            cand = cand[:rng.randint(0, max(1, len(cand) // 2))]
        if kind == "gap" and rng.random() < 0.7:
            size = rng.randint(2, m)
            base = [rng.choice(words) for _ in range(size + 1)]
            refs = [base, base[:size - 1]]
            rng.shuffle(refs)
            cand = base[:size]
        out += [str(len(refs)), show(cand[:20000])] + [show(r) for r in refs]
print("\n".join(out))
