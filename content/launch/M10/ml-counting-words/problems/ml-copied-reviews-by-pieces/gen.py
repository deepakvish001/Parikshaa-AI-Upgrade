import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, size, kind = A[0], A[1], A[2], A[3], A[4]
letters = "ab" if kind in ("repeat", "short") else "aeiklmnorstdh"


def word():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 6)))


def text(want):
    ws = [word()]
    while sum(map(len, ws)) + len(ws) - 1 < want:
        ws.append(word())
    return ws


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    c = n if full else rng.randint(1, n)
    k = 6 if kind == "wide" else rng.randint(3, 5) if kind == "full" else (rng.randint(4, 8) if kind == "short" else rng.randint(1, 5))
    m = 128 if kind == "wide" else 64 if kind == "full" else rng.randint(1, 16)
    p = 2147483647 if full else rng.choice([257, 1009, 65537, 1000003, 2147483647])
    need = rng.randint(m // 4, m // 2) if full else rng.randint(1, max(1, m // 2))
    texts = []
    for _ in range(c):
        if texts and rng.random() < 0.6:
            ws = list(rng.choice(texts))
            for _ in range(rng.randint(0, 2)):
                ws[rng.randrange(len(ws))] = word()
        else:
            ws = text(rng.randint(1, 6) if kind == "short" else rng.randint(max(1, size // 2), size))
        texts.append(ws)
    out.append("%d %d %d %d %d" % (c, k, m, p, max(1, need)))
    out.append(" ".join(str(rng.randint(1, p - 1)) for _ in range(m)))
    out.append(" ".join(str(rng.randint(0, p - 1)) for _ in range(m)))
    out += [" ".join(ws) for ws in texts]
print("\n".join(out))
