import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def full(d):
    return d + "0123456789X"[sum(int(c) * (i + 2) for i, c in enumerate(d)) % 11]


def fresh():
    while kind == "crosses":
        d = full("".join(rng.choice("0123456789") for _ in range(7)))
        if d[7] == "X" or rng.random() < 0.2:
            return d
    return full("".join(rng.choice("0123456789") for _ in range(7)))


def near(card):
    out = []
    for i in range(8):
        for ch in "0123456789X" if i == 7 else "0123456789":
            out.append(card[:i] + ch + card[i + 1:])
        if i < 7:
            out.append(card[:i] + card[i + 1] + card[i] + card[i + 2:])
    return sorted({c for c in out if c != card and c[:7].isdigit() and full(c[:7]) == c})


def slip(card):
    i = rng.randint(0, 6)
    if rng.random() < 0.5:
        return card[:i] + card[i + 1] + card[i] + card[i + 2:]
    i = rng.randint(0, 7)
    return card[:i] + rng.choice("0123456789") + card[i + 1:]


def dress(card):
    r = rng.random()
    if r < 0.2:
        card = card[:4] + rng.choice([" ", "-", " - "]) + card[4:]
    elif r < 0.3:
        card = " " + card[:7] + "-" + card[7:] + " "
    return card.lower() if rng.random() < 0.4 else card


print(t)
for _ in range(t):
    known, typed = [], []
    for _ in range(rng.randint(0, n)):
        card = fresh()
        r = rng.random()
        if r < 0.2:
            known.append(card)
            typed.append(card)
        elif r < 0.4:
            typed.append(card)
            known += near(slip(card))[:1]
        elif r < 0.9:
            bad = slip(card)
            others = near(bad)
            count = rng.choice([0, 2, 2, 3] if kind == "twins" else [0, 1, 1, 1, 2])
            known += rng.sample(others, min(count, len(others)))
            if rng.random() < 0.5 and card != bad:
                known.append(card)
            typed.append(bad)
        else:
            known.append(card)
            typed.append(rng.choice([card[:7], card + "0", "", "-", "O" + card[1:], "X" + card[1:], card[:6] + "X" + card[7], "no card"]))
    known = sorted(set(known))[:100]
    rng.shuffle(known)
    print(json.dumps({"known": known, "typed": [dress(c) for c in typed]}))
