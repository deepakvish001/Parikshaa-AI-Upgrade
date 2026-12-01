# Args: seed t len mode. Prints one test: "t", then t lines. Each line has about len characters
# (at least 1). The total stays under the 5 * 10^5 limit when t * len <= 5 * 10^5.
# Line kinds:
#   pal    - letters and digits that read the same both ways (any case), with spaces and
#            punctuation mixed in at random
#   near   - like pal, but 1 kept character deep inside is changed, so the answer is NO
#   digit  - like near, but the changed character is a digit changed to another digit
#   junk   - only spaces and punctuation (the answer is YES)
#   rand   - random printable characters (almost always NO at the first pair)
# Modes: one of the kinds for every line, or "mix" (each line picks a kind at random).
import random
import sys

args = sys.stdin.readline().split()
seed, t, ln = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mix"
rng = random.Random(seed)
LET = "abcdefghijklmnopqrstuvwxyz"
DIG = "0123456789"
PUN = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
JUNK = PUN + "   "


def case(c):
    return c.upper() if rng.random() < 0.5 else c


def core_pal(k, digits):
    pool = LET + (DIG if digits else "")
    half = [rng.choice(pool) for _ in range(k // 2)]
    mid = [rng.choice(pool)] if k % 2 else []
    return half + mid + half[::-1]


def sprinkle(core, total, junk_rate):
    out = []
    for c in core:
        while rng.random() < junk_rate and len(out) + len(core) < total:
            out.append(rng.choice(JUNK))
        out.append(case(c))
    while len(out) < total and rng.random() < 0.5:
        out.append(rng.choice(JUNK))
    return out


def fix_ends(chars):
    if not chars:
        chars = [rng.choice(PUN)]
    if chars[0] == " ":
        chars[0] = rng.choice(PUN)
    if chars[-1] == " ":
        chars[-1] = rng.choice(PUN)
    return "".join(chars)


def make(kind, L):
    L = max(1, L)
    if kind == "junk":
        return fix_ends([rng.choice(JUNK) for _ in range(L)])
    if kind == "rand":
        return fix_ends([chr(rng.randint(32, 126)) for _ in range(L)])
    rate = rng.choice([0.0, 0.1, 0.3, 0.6])
    k = max(1, int(L / (1 + rate * 1.5)))
    core = core_pal(k, digits=(kind == "digit" or rng.random() < 0.5))
    if kind in ("near", "digit") and k >= 2:
        # change 1 kept character in the inner part, so many pairs match first
        pos = rng.randint(k // 4, k // 2 - 1) if k >= 4 else 0
        if kind == "digit":
            old = core[pos]
            core[pos] = rng.choice([d for d in DIG if d != old])
            core[k - 1 - pos] = rng.choice([d for d in DIG if d != core[pos]])
        else:
            core[pos] = rng.choice([c for c in LET + DIG if c != core[k - 1 - pos]])
    return fix_ends(sprinkle(core, L, rate)[:100000])


kinds = ["pal", "near", "digit", "junk", "rand"]
lines = []
for _ in range(t):
    kind = rng.choice(kinds) if mode == "mix" else mode
    L = rng.randint(max(1, ln // 2), ln) if mode == "mix" else ln
    lines.append(make(kind, L))
print(t)
print("\n".join(lines))
