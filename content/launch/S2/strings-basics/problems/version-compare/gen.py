# Args: seed t maxparts [mode]. Prints one test: t lines "a b" of version strings.
# A version is 1..maxparts parts joined by dots; a part is 1 to 9 digits (leading zeros allowed);
# every version has at most 60 characters.
# Modes: random (default), close (b is a small change of a: a trailing .0, a part +-1, extra
#        leading zeros, one more part, 9 against 10 ...), big (parts of up to 9 digits),
#        zeros (many zero parts and leading zeros), equal (b is a written differently, same version).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxparts = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def value():
    r = rng.random()
    if mode == "big" and r < 0.6:
        return rng.randint(0, 999999999)
    if mode == "zeros" and r < 0.5:
        return 0
    if r < 0.55:
        return rng.randint(0, 12)
    if r < 0.85:
        return rng.randint(0, 999)
    return rng.randint(0, 999999999)


def text(v, pad_chance):
    s = str(v)
    if rng.random() < pad_chance and len(s) < 9:
        s = "0" * rng.randint(1, 9 - len(s)) + s
    return s


def join(vals, pad_chance=0.0):
    return ".".join(text(v, pad_chance) for v in vals)


def make_pair():
    k = rng.randint(1, maxparts)
    a = [value() for _ in range(k)]
    pad = 0.3 if mode == "zeros" else 0.08
    if mode in ("close", "equal"):
        b = list(a)
        r = rng.random()
        if mode == "equal" or r < 0.25:
            b = b + [0] * rng.randint(1, 3)
            return join(a, pad), join(b, 0.5)
        if r < 0.45:
            p = rng.randrange(len(b))
            b[p] = max(0, b[p] + rng.choice([-1, 1]))
        elif r < 0.6:
            b = b + [rng.randint(1, 9)]
        elif r < 0.75:
            p = rng.randrange(len(b))
            b[p] = rng.choice([9, 99, 999]) if rng.random() < 0.5 else rng.choice([10, 100, 1000])
            a[p] = 10 if b[p] == 9 else 9 if b[p] == 10 else b[p] // 10 if b[p] > 10 else b[p]
        else:
            p = rng.randrange(len(b))
            b[p] = rng.randint(0, 99)
        if rng.random() < 0.5:
            a, b = b, a
        return join(a, pad), join(b, pad)
    m = rng.randint(1, maxparts)
    b = [value() for _ in range(m)]
    if rng.random() < 0.3:
        b[: min(k, m)] = a[: min(k, m)]
    return join(a, pad), join(b, pad)


lines = [str(t)]
for _ in range(t):
    while True:
        x, y = make_pair()
        if len(x) <= 60 and len(y) <= 60:
            break
    lines.append(x + " " + y)
print("\n".join(lines))
