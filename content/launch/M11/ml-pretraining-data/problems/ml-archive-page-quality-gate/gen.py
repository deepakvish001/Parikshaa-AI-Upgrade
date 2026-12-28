import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, maxl, kind = A[0], A[1], A[2], A[3]
ALNUM = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
SYM = "#*|@~-,;:!?'()/&%=+.$"


def word(psym, lo, hi):
    return "".join(rng.choice(SYM) if rng.random() < psym else rng.choice(ALNUM) for _ in range(rng.randint(lo, hi)))


def page():
    lines = []
    m = rng.randint(1, maxl)
    psym = rng.choice([0.0, 0.0, 0.1, 0.2, 0.4])
    lo, hi = rng.choice([(1, 3), (2, 6), (3, 8), (3, 8), (2, 5), (9, 13)])
    prep, pell = rng.choice([0.0, 0.2, 0.4]), rng.choice([0.0, 0.2, 0.4])
    most = rng.choice([3, 6, 10])
    for _ in range(m):
        if lines and rng.random() < prep:
            lines.append(rng.choice(lines))
            continue
        ws = [word(psym, lo, hi) for _ in range(rng.randint(1, most))]
        if kind == "near":
            ws = [word(0.0, 9, 11) for _ in ws]
        s = " ".join(ws)
        if rng.random() < pell:
            s += "..."
        lines.append(s)
    return lines


def marks():
    k = rng.randint(1, max(1, maxl // 10))
    lines = [" ".join(word(0.0, 4, 4) for _ in range(3)) for _ in range(10 * k)]
    if rng.random() < 0.5:
        for i in range(3 * k):
            lines[i] += "..."
    else:
        for i in range(0, 10 * k, 4):
            lines[i] = lines[i + 1] if i + 1 < 10 * k else lines[i]
        rng.shuffle(lines)
    return lines


out = [str(t)]
for _ in range(t):
    p = marks() if kind == "marks" else page()
    out.append(str(len(p)))
    out += p
print("\n".join(out))
