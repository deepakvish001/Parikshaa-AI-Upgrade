import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]
big = kind in ("full", "long")
letters = "ab" if kind == "two" else "adehinrs"


def text(size):
    ws, left = [], size
    while left > 0:
        w = min(left, rng.randint(1, 6))
        ws.append("".join(rng.choice(letters) for _ in range(w)))
        left -= w
    return " ".join(ws)


def blur(line):
    out = []
    for ch in line:
        z = rng.random()
        if ch == " ":
            if z > 0.3:
                out.append(ch)
        elif z < 0.1:
            continue
        elif z < 0.2:
            out.append(rng.choice(letters))
        elif z < 0.3:
            out += [ch, ch]
        else:
            out.append(ch)
    return " ".join("".join(out).split())


out = [str(t)]
for _ in range(t):
    n = k if big else rng.randint(1, k)
    out.append("%d %d %s" % (n, rng.randint(6, 8) if big else rng.randint(1, 6), rng.choice(["1", "2", "3", "0.5", "10", "0.1", "1.5"])))
    truth = text(m if big else rng.randint(1, m))
    out.append(truth)
    for _ in range(n):
        x = blur(truth)
        if kind == "short":
            x = x[:rng.randint(0, 3)].strip()
        if kind == "repeat" and rng.random() < 0.6:
            x = rng.choice(truth.replace(" ", "")) * rng.randint(1, 9)
        if kind == "border" and rng.random() < 0.5:
            x = " ".join(truth.replace(" ", ""))
        if kind == "long":
            x = text(m)
        out.append(x[:20000].strip() or "-")
print("\n".join(out))
