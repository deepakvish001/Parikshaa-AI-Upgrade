import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m, q, kind = A[1], A[2], A[3], A[4]
abc = "abcdef"[:k]
LIMIT = 50000


def word(lo, hi):
    return "".join(rng.choice(abc) for _ in range(rng.randint(lo, hi)))


if kind == "mix":
    words = [word(2, 4) for _ in range(m)]
elif kind == "dense":
    words = [word(3, 5) for _ in range(m)]
elif kind == "line":
    # only "a" may be sung, and only a bounded number of times
    words = list(abc[1:]) + ["a" * m]
elif kind == "two":
    words = ["b" * 3] + [c for c in abc[2:]] + ["a" * m, "b" + "a" * (m // 2)]
elif kind == "cycle":
    words = [c + c for c in abc]
elif kind == "tail":
    words = [x + y for x in abc for y in abc if y <= x]
elif kind == "big":
    words, total = [], 0
    while len(words) < m and total < LIMIT - 12:
        words.append(word(5, 9))
        total += len(words[-1])
else:
    words = [word(1, 2)]
words = [w for w in words if w]


def build(words):
    kids, bad = [{}], [False]
    for w in words:
        u = 0
        for ch in w:
            if ch not in kids[u]:
                kids[u][ch] = len(kids)
                kids.append({})
                bad.append(False)
            u = kids[u][ch]
        bad[u] = True
    go = [None] * len(kids)
    fail = [0] * len(kids)
    order = [0]
    for u in order:
        go[u] = dict(go[fail[u]]) if u else {c: 0 for c in abc}
        bad[u] = bad[u] or bad[fail[u]]
        for c, v in kids[u].items():
            fail[v] = go[fail[u]][c] if u else 0
            go[u][c] = v
            order.append(v)
    return go, bad


go, bad = build(words)


def step(state, c):
    v = go[state][c]
    return None if bad[v] else v


if not any(step(0, c) is not None for c in abc):
    words = [abc[0] * 3]
    go, bad = build(words)

openings, budget = [], 10**5
while len(openings) < q and budget > 0:
    want = rng.randint(1, max(1, min(8 if q > 5 else 60000, budget // (q - len(openings)))))
    state, tune = 0, []
    while len(tune) < want:
        safe = [c for c in abc if step(state, c) is not None]
        if not safe:
            break
        c = rng.choice(safe)
        state = step(state, c)
        tune.append(c)
    if not tune:
        break
    openings.append("".join(tune))
    budget -= len(tune)
if not openings:
    words = [abc[0] * 3]
    openings = [abc[0]]
print(k, len(words), len(openings))
print("\n".join(words))
print("\n".join(openings))
