import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, size, kind = A[0], A[1], A[2], A[3], A[4]
words = ["train", "rain", "late", "gate", "five", "nine", "to", "two", "on", "platform", "is", "coming", "going", "12", "121"]
if kind == "tiny":
    words = ["a", "b", "ab", "ba"]


def sentence(m):
    out = []
    while len(out) < m and len(" ".join(out)) < 85:
        out.append(rng.choice(words))
    return out


def noisy(ws):
    out = []
    for w in ws:
        r = rng.random()
        if r < 0.12:
            continue
        if r < 0.24:
            out.append(rng.choice(words))
        elif r < 0.34:
            out += [w, rng.choice(words)]
        elif r < 0.44 and out:
            out[-1] += w
        else:
            out.append(w)
    return out


def show(ws):
    s = " ".join(ws)[:100].strip()
    return s if s else "-"


out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    out.append(str(m))
    for _ in range(m):
        a = sentence(99 if kind == "full" else rng.randint(0 if kind != "mix" else 1, size))
        b = noisy(a) if rng.random() < 0.8 else sentence(99 if kind == "full" else rng.randint(0, size))
        if kind == "bare":
            a = []
            b = sentence(rng.randint(0, 2)) if rng.random() < 0.5 else []
        if kind == "uneven":
            a = sentence(1) if rng.random() < 0.6 else sentence(size)
            b = noisy(a)
        out += [show(a), show(b)]
print("\n".join(out))
