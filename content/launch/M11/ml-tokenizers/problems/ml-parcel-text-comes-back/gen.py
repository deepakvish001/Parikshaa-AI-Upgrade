import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
SETS = {
    "plain": [97, 98, 99],
    "hindi": [0x915, 0x93E, 0x930, 0x92E, 97],
    "wide": [0x1F4E6, 0x1F69A, 0x20B9, 0xE9, 0x7FF, 0x800, 0xFFFF, 0x10000, 0x10FFFF, 98],
    "odd": [97, 98, 0xA0, 0x3000, 0x2003, 0x0B, 0x0D],
}
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(0, n)
    name = kind if kind in SETS else rng.choice(sorted(SETS))
    letters = SETS[name] if kind != "full" else list(range(0x905, 0x939)) + [97, 98]
    blanks = [32, 32, 9, 10] if rng.random() < 0.7 or kind == "blank" else [32]
    v = 1000 if kind == "full" else rng.randint(0, 6)
    words = []
    for _ in range(v * 3):
        w = [rng.choice(letters) for _ in range(rng.randint(1, 3))]
        if rng.random() < 0.15:
            w = [rng.choice(blanks)]
        if w not in words and len(words) < v:
            words.append(w)
    text = []
    p = 0.8 if kind == "blank" else 0.35
    while len(text) < m:
        if rng.random() < p:
            text.append(rng.choice(blanks))
        elif words and rng.random() < 0.6:
            text += rng.choice(words)
        else:
            text.append(rng.choice(letters))
    text = text[:m]
    out.append(str(len(words)))
    out += [" ".join(map(str, [len(r)] + r)) for r in words + [text]]
print("\n".join(out))
