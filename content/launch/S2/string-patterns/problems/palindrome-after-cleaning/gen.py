# Args: seed t lo hi [mode]. Prints one test: t lines, each of lo..hi characters (all lines together <= 500000),
# never starting or ending with a space.
# Modes: pal (default: a palindrome of letters and digits, letters in random case, with spaces and
#        punctuation pushed in at random places), near (like pal, but one letter or digit is changed),
#        digitbreak (a palindrome of letters with ONE extra digit pushed in off the middle: the answer is NO),
#        caseonly (a palindrome whose mirror letters often differ only in case: the answer is YES),
#        junk (spaces and punctuation only: the answer is YES), random (any letters, digits and junk).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "pal"
rng = random.Random(seed)
LOW = "abcdefghijklmnopqrstuvwxyz"
DIG = "0123456789"
JUNK = " ,.!?;:'-"


def palin(m, alphabet):
    half = [rng.choice(alphabet) for _ in range(m // 2)]
    mid = [rng.choice(alphabet)] if m % 2 else []
    return half + mid + half[::-1]


def recase(chars, p):
    return [c.upper() if c.isalpha() and rng.random() < p else c for c in chars]


def add_junk(core, length):
    # push junk characters in at random places until the line has the wanted length
    out = list(core)
    extra = max(0, length - len(out))
    cuts = sorted(rng.randint(0, len(out)) for _ in range(extra))
    res, last = [], 0
    for c in cuts:
        res.extend(out[last:c])
        res.append(rng.choice(JUNK))
        last = c
    res.extend(out[last:])
    return res


def fix_ends(chars):
    if chars and chars[0] == " ":
        chars[0] = "."
    if chars and chars[-1] == " ":
        chars[-1] = "!"
    return chars


def line(length):
    m = max(1, int(length * rng.uniform(0.6, 0.9))) if length > 1 else 1
    if mode == "junk":
        return fix_ends([rng.choice(JUNK) for _ in range(length)])
    if mode == "random":
        return fix_ends([rng.choice(LOW + LOW.upper() + DIG + JUNK) for _ in range(length)])
    if mode == "digitbreak":
        m = max(2, min(m, length - 1))
        core = palin(m - 1, LOW)
        n = len(core)
        while True:
            pos = rng.randint(0, n)
            if not (n % 2 == 0 and pos == n // 2):
                break
        core.insert(pos, rng.choice(DIG))
        return fix_ends(add_junk(recase(core, 0.3), length))
    core = palin(m, LOW + DIG if mode != "caseonly" else LOW)
    if mode == "near" and len(core) >= 2:
        while True:
            pos = rng.randrange(len(core))
            if not (len(core) % 2 == 1 and pos == len(core) // 2):
                break
        core[pos] = rng.choice([c for c in LOW + DIG if c != core[pos]])
    core = recase(core, 0.5 if mode == "caseonly" else 0.3)
    return fix_ends(add_junk(core, length))


print(t)
for _ in range(t):
    print("".join(line(rng.randint(lo, hi))))
