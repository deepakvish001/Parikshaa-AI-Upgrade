# Args: seed t len m mode. Prints one test: t, then t strings of kite colours (letters a..z).
# Every case uses only the first m letters; the args keep t * len <= 2 * 10^5.
# Modes:
#   random   - length uniform in 1..len, every kite a random colour
#   equal    - every one of the m colours has len // m kites (the most clashes)
#   near     - every colour has len // m minus 0, 1 or 2 kites (clashes that push each other down)
#   distinct - the m colours have m, m - 1, ..., 1 kites times len // (m * (m + 1) / 2): answer 0
#   lowfull  - m colours with 1..m-ish small counts plus repeats, so some colours must vanish
import random
import sys

args = sys.stdin.readline().split()
seed, t, ln, m = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:m]


def build(counts):
    s = []
    cols = list(letters)
    rng.shuffle(cols)
    for ch, c in zip(cols, counts):
        s.extend(ch * c)
    rng.shuffle(s)
    return "".join(s) if s else letters[0]


cases = []
for _ in range(t):
    if mode == "equal":
        cases.append(build([max(1, ln // m)] * m))
    elif mode == "near":
        base = max(3, ln // m)
        cases.append(build([base - rng.randint(0, 2) for _ in range(m)]))
    elif mode == "distinct":
        unit = max(1, ln // (m * (m + 1) // 2))
        cases.append(build([(m - i) * unit for i in range(m)]))
    elif mode == "lowfull":
        cases.append(build([rng.randint(1, max(1, min(ln // m, 4))) for _ in range(m)]))
    else:
        L = rng.randint(1, ln)
        cases.append("".join(rng.choice(letters) for _ in range(L)))
print(t)
print("\n".join(cases))
