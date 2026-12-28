import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, m, kind = A[0], A[1], A[2], A[3], A[4]
words = ["rain", "road", "bus", "late", "open", "milk", "bridge", "sunday", "shut", "at", "noon"]
big = kind in ("full", "long")
if kind == "two":
    words = words[:2]
if big:
    words = ["".join(rng.choice("aeiklmnrst") for _ in range(rng.randint(2, 4))) for _ in range(200 if kind == "full" else 12)]


def show(ws):
    return " ".join([str(len(ws))] + ws)


out = [str(t)]
for _ in range(t):
    pairs = s if big else rng.randint(1, s)
    out.append("%d %d %s" % (pairs, rng.randint(1, 3), rng.choice(["0.5", "1", "2", "1.2", "3", "10", "0.1"])))
    for _ in range(pairs):
        ref = [rng.choice(words) for _ in range(m if big else rng.randint(1, m))]
        summ = [w for w in ref if rng.random() < 0.7]
        summ = [rng.choice(words) if rng.random() < 0.15 else w for w in summ]
        if kind == "turn" and len(summ) > 1:
            cut = rng.randint(1, len(summ) - 1)
            summ = summ[cut:] + summ[:cut]
        if kind == "short":
            summ = summ[:rng.randint(0, 2)]
        if kind == "extra":
            summ = [w for x in summ for w in ([x, rng.choice(words)] if rng.random() < 0.5 else [x])]
        if kind == "long":
            summ = [rng.choice(words) for _ in range(m)]
        out += [show(ref), show(summ[:5000])]
print("\n".join(out))
