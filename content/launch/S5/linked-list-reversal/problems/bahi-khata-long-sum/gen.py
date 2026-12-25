# Args: seed t lmin lmax [mode]. Prints t pairs of numbers. Each number is a chain of digit slips:
# "len head", then the digit on each slip, then next[] (0 = last slip). The first slip holds the most
# significant digit, which is not 0 unless the number is just 0.
# Modes: random (default: both lengths in lmin..lmax), equal (same length), nines (one number is all 9s and
#        the other is short, so the carry runs to the very front), short (the second number has 1..3 digits),
#        carry (the sum is 1 followed by zeros, a carry at every place), gap (a long run of 9s and a short
#        number, so the carry goes on long after the short one ends),
#        zero (one number is 0), straight (slips 1, 2, ..., len in order), mix (each pair picks one mode).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lmin, lmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "equal", "nines", "short", "zero", "straight"]


def number(length, all_nines=False):
    if all_nines:
        return [9] * length
    d = [rng.randint(0, 9) for _ in range(length)]
    if length > 1 or rng.random() < 0.9:
        d[0] = rng.randint(1, 9)
    return d


def chain(digits, shuffle):
    n = len(digits)
    order = list(range(1, n + 1))
    if shuffle:
        rng.shuffle(order)
    val = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for pos, node in enumerate(order):
        val[node] = digits[pos]
        if pos + 1 < n:
            nxt[node] = order[pos + 1]
    return [f"{n} {order[0]}", " ".join(map(str, val[1:])), " ".join(map(str, nxt[1:]))]


out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    la = rng.randint(lmin, lmax)
    lb = rng.randint(lmin, lmax)
    a = number(la)
    if m == "equal":
        b = number(la)
    elif m == "nines":
        a = number(la, True)
        b = number(rng.randint(1, min(3, la)))
        b[-1] = max(b[-1], 1)
    elif m == "carry":
        b = [9 - x for x in a]
        b[-1] += 1
        if b[-1] == 10:
            a[-1], b[-1] = 1, 9
        while len(b) > 1 and b[0] == 0:
            b.pop(0)
    elif m == "gap":
        a = number(la, True)
        a[0] = rng.randint(1, 8)
        b = [rng.randint(1, 9), rng.randint(0, 9), rng.randint(1, 9)]
    elif m == "short":
        b = number(rng.randint(1, 3))
    elif m == "zero":
        b = [0]
    else:
        b = number(lb)
    if rng.random() < 0.5:
        a, b = b, a
    shuffle = m != "straight"
    out += chain(a, shuffle) + chain(b, shuffle)
print("\n".join(out))
