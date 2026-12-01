# Args: seed t mode. Prints one test: t, then for each recording a line with n and a
# line with the string s.
# Modes:
#   small  - n from 1 to 9, letters a and b only (the brute checks it)
#   mix    - about 2 * 10^5 letters in all, split over t recordings; each recording is
#            one of the kinds below, chosen at random
#   yes    - a word w written twice, with 1 extra letter put anywhere (answer YES)
#   early  - like yes, but the extra letter is in the first half (keeping the first
#            half as w fails here)
#   square - a word w written twice and nothing else: even length, answer NO
#   near   - like yes, then 1 letter changed: almost always NO
#   one    - every recording has n = 1
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000


def word(m, abc):
    return "".join(rng.choice(abc) for _ in range(m))


def make(kind, length, abc):
    if kind == "one" or length < 3:
        return word(max(1, min(length, 2)), abc) if kind != "one" else word(1, abc)
    if kind == "square":
        m = max(1, length // 2)
        w = word(m, abc)
        return w + w
    m = (length - 1) // 2
    w = word(m, abc)
    base = w + w
    if kind == "early":
        p = rng.randint(0, m - 1)
    else:
        p = rng.randint(0, 2 * m)
    s = base[:p] + rng.choice(abc) + base[p:]
    if kind == "near":
        q = rng.randrange(len(s))
        s = s[:q] + rng.choice([c for c in abc if c != s[q]]) + s[q + 1:]
    return s


lines = [str(t)]
if mode == "small":
    strs = [word(rng.randint(1, 9), "ab") for _ in range(t)]
else:
    each = BUDGET // t
    strs = []
    for _ in range(t):
        abc = rng.choice(["ab", "abc", "xyz", "abcdefghijklmnopqrstuvwxyz"])
        if mode == "mix":
            kind = rng.choice(["yes", "early", "square", "near"])
            length = rng.randint(1, each)
        else:
            kind = mode
            length = each
        strs.append(make(kind, length, abc))
for s in strs:
    lines.append(str(len(s)))
    lines.append(s)
print("\n".join(lines))
