import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
EDGE = [0, 65, 127, 128, 143, 144, 159, 160, 191, 192, 193, 194, 223, 224, 225, 237, 239, 240, 241, 244, 245, 255]
POOL = [65, 0x7F, 0x80, 0x7FF, 0x800, 0x915, 0x93E, 0x20B9, 0xD7FF, 0xE000, 0xFFFD, 0xFFFF, 0x10000, 0x1F4E6, 0x10FFFF]
out = [str(t)]
for _ in range(t):
    size = n if kind in ("full", "single", "junk") else rng.randint(1, n)
    data = []
    while len(data) < size:
        r = rng.random()
        if kind == "junk" or (kind in ("mix", "edge") and r < (0.7 if kind == "edge" else 0.25)):
            data.append(rng.choice(EDGE))
        elif kind == "cut" and r < 0.5:
            letter = list(chr(rng.choice(POOL[2:])).encode())
            data += letter[:rng.randint(1, len(letter))]
        else:
            data += list(chr(rng.choice(POOL)).encode())
    data = data[:size]
    pieces, at = [], 0
    while at < size:
        k = 1 if kind == "single" else rng.randint(1, 4) if kind in ("full", "junk") else rng.randint(0, 4)
        pieces.append(data[at:at + k])
        at += k
    out.append(str(len(pieces)))
    out += [" ".join(map(str, [len(p)] + p)) for p in pieces]
print("\n".join(out))
