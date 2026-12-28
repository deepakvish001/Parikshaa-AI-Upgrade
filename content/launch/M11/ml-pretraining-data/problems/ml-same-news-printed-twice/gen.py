import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
V = ["rain", "mill", "tea", "price", "road", "ship", "fair", "bank", "school", "rice", "train", "river", "market", "strike", "village", "news", "city", "oil", "salt", "cloth", "union", "bus", "port", "fire", "1947", "42"]
maxw = 8 if n <= 12 else 60


def fresh(vocab):
    if kind == "archive":
        return [rng.choice(vocab) for _ in range(rng.randint(44, 54))]
    lo = 1 if kind == "short" else 2
    return [rng.choice(vocab) for _ in range(rng.randint(lo, 5 if kind == "short" else maxw))]


def edit(ws, vocab):
    ws = list(ws)
    for _ in range(rng.randint(1, 3)):
        r = rng.random()
        if r < 0.4 and ws:
            ws[rng.randrange(len(ws))] = rng.choice(vocab)
        elif r < 0.7 or len(ws) < 2:
            ws.insert(rng.randint(0, len(ws)), rng.choice(vocab))
        else:
            ws.pop(rng.randrange(len(ws)))
    return ws or [rng.choice(vocab)]


def dress(ws):
    out = []
    for w in ws:
        r = rng.random()
        if r < 0.2:
            w = w.upper()
        elif r < 0.4:
            w = w.capitalize()
        if rng.random() < (0.4 if kind == "punct" else 0.15):
            w = w + rng.choice([",", ".", "!", "--", ":", "'s"])
        if rng.random() < (0.2 if kind == "punct" else 0.05):
            w = rng.choice(["(", "\"", "*"]) + w
        out.append(w)
    return " ".join(out)


out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "archive") else rng.randint(1, n)
    vocab = V[:rng.choice([3, 4, 5])] if kind == "tie" else V
    k = 1 if kind == "tie" else rng.randint(1, 5 if kind == "short" else 3)
    p = rng.choice([1, 30, 50, 60, 75, 100, rng.randint(1, 100)])
    if kind == "archive":
        k, p = rng.randint(2, 3), rng.choice([50, 60, 75])
    pages = []
    for i in range(m):
        r = rng.random()
        if not pages or r < (0.9 if kind == "archive" else 0.3):
            ws = fresh(vocab)
        else:
            src = pages[-1] if kind == "chain" else rng.choice(pages)
            ws = list(src) if r < (0.92 if kind == "archive" else 0.5) else edit(src, vocab)
        pages.append(ws)
    out.append("%d %d %d" % (m, k, p))
    out += [dress(ws) for ws in pages]
print("\n".join(out))
