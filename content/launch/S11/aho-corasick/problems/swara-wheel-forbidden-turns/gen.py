import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
swaras = "SRGMPDN"


def word(length, letters):
    return "".join(rng.choice(letters) for _ in range(length))


def fill(letters, room, lo, hi):
    out = []
    while room >= lo:
        length = rng.randint(lo, min(hi, room))
        out.append(word(length, letters))
        room -= length
    return out


if kind == "mix":
    phrases = fill(rng.sample(swaras, rng.randint(2, 3)), 15, 1 if rng.random() < 0.3 else 2, 4)
elif kind in ("two", "wrap", "deep"):
    a, b = rng.sample(swaras, 2)
    phrases = [c for c in swaras if c not in (a, b)]
    if kind == "two":
        phrases += fill([a, b], 10, 2, 4)
    elif kind == "wrap":
        phrases += [a * rng.randint(3, 5), word(5, [a, b])]
    else:
        phrases += [word(rng.randint(8, 10), [a, b])]
elif kind == "one":
    c = rng.choice(swaras)
    phrases = [c * 15]
elif kind == "long":
    phrases = [word(15, rng.sample(swaras, 2))]
elif kind == "none":
    phrases = list(swaras)
elif kind == "pairs":
    phrases = fill(list(swaras), 15, 2, 2)
elif kind == "split":
    phrases = [word(7, swaras), word(8, swaras[:2])]
else:
    a, b = swaras[0], swaras[6]
    phrases = [a * 7 + b, b * 6 + a]
rng.shuffle(phrases)
print(n, len(phrases))
print("\n".join(phrases))
