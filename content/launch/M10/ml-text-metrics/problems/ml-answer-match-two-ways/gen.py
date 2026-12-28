import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, n, kind = A[0], A[1], A[2], A[3], A[4]
plain = ["gate", "platform", "five", "5", "late", "train", "bridge", "near", "lift", "ticket"]
if kind == "tiny":
    plain = plain[:3]
odd = ["the", "a", "an", "The", "A", "\"The\"", "the,", "don't", "10-30", "1030", "dont", "Gate", "GATE!", "low_floor", "lowfloor", "-", "...", "(an)"]


def text(m):
    out = []
    for _ in range(m):
        out.append(rng.choice(odd) if rng.random() < (0.45 if kind != "tiny" else 0.1) else rng.choice(plain))
    if kind == "bare" and rng.random() < 0.6:
        out = [rng.choice(["the", "a", "!!", "-", "An", "(the)"]) for _ in range(rng.randint(1, 3))]
    return out


def show(words):
    s = " ".join(words)[:1000].strip()
    return s if s else "the"


out = [str(t)]
for _ in range(t):
    q = k if kind == "full" else rng.randint(1, k)
    mine = text(n if kind == "full" else rng.randint(1, n))
    out += [str(q), show(mine)]
    for _ in range(q):
        pick = rng.random()
        if kind == "near" and pick < 0.5:
            other = [w.upper() if rng.random() < 0.5 else w + "." for w in mine]
            if pick < 0.2:
                rng.shuffle(other)
        elif kind == "full" and pick < 0.5:
            other = [w for w in mine if rng.random() < 0.8] or ["gate"]
        else:
            other = text(n if kind == "full" else rng.randint(1, n))
        out.append(show(other))
print("\n".join(out))
