import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
NUKTA = {0x958: 0x915, 0x959: 0x916, 0x95A: 0x917, 0x95B: 0x91C, 0x95C: 0x921, 0x95D: 0x922, 0x95E: 0x92B, 0x95F: 0x92F, 0x929: 0x928, 0x931: 0x930, 0x934: 0x933}
ACCENT = {0xE9: (0x65, 0x301), 0xF1: (0x6E, 0x303), 0x101: (0x61, 0x304), 0x1D6: (0x75, 0x308, 0x304)}
UP = [0x2070, 0xB9, 0xB2, 0xB3, 0x2074, 0x2075, 0x2076, 0x2077, 0x2078, 0x2079]


def base(size):
    out = []
    while len(out) < size:
        r = rng.random()
        if r < 0.3:
            out.append(rng.choice(list(NUKTA)))
            if rng.random() < 0.3:
                out.append(0x94D)
        elif r < 0.6:
            out.append(rng.choice([0x915, 0x921, 0x928, 0x92C, 0x930]))
            out += rng.choice([[], [0x93E], [0x93F], [0x902, 0x93E], [0x93E, 0x902], [0x93C, 0x952, 0x951]])
        elif r < 0.8:
            out.append(0x30 + rng.randint(0, 9))
        elif r < 0.9:
            out.append(rng.choice(list(ACCENT)))
        else:
            out.append(rng.choice([0x41, 0x61, 0x42, 0x966 + rng.randint(0, 9)]))
    return out


def vary(name):
    out = []
    for c in name:
        r = rng.random()
        if c in NUKTA and r < 0.5:
            out += [NUKTA[c], 0x93C]
        elif c in ACCENT and r < 0.5:
            out += ACCENT[c]
        elif 0x30 <= c <= 0x39 and r < 0.6:
            d = c - 0x30
            out.append(rng.choice([0xFF10 + d, UP[d], 0x245F + d if d else 0xFF10]))
        elif 0x41 <= c <= 0x7A and r < 0.4:
            out.append(c + 0xFEE0)
        else:
            out.append(c)
    for i in range(len(out) - 1):
        if out[i:i + 2] in ([0x93C, 0x94D], [0x952, 0x951]) and rng.random() < 0.5:
            out[i], out[i + 1] = out[i + 1], out[i]
    return out[:24]


def near(name):
    out = list(name)
    i = rng.randrange(len(out))
    r = rng.random()
    if out[i] in NUKTA and r < 0.7:
        out[i] = NUKTA[out[i]]
    elif 0x30 <= out[i] <= 0x39 and r < 0.7:
        out[i] += 0x966 - 0x30
    elif len(out) > 1:
        j = rng.randrange(len(out))
        out[i], out[j] = out[j], out[i]
    return out


out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "wide") else rng.randint(1, n)
    roots = [base(rng.randint(1, 10 if kind in ("full", "wide") else 4)) for _ in range(max(1, m // 3))]
    if kind == "near":
        roots = [base(rng.randint(2, 4))]
        roots += [near(roots[0]) for _ in range(4)]
    if kind == "wide":
        roots = [[0x915] + [0x30 + int(d) for d in str(i)] for i in range(max(1, m // 3))]
    out.append(str(m))
    for _ in range(m):
        out.append(" ".join("%04X" % c for c in vary(rng.choice(roots))))
print("\n".join(out))
