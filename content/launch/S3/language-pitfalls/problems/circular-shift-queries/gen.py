# Args: seed n q vmode kmode [mix]. Prints one test: "n q", the n values, then q commands.
# Value modes: small (0..9), big (-10^9..10^9), neg (-10^9..-1), distinct (1..n shuffled).
# Scroll modes for k:
#   small  - |k| up to 2n, both signs
#   huge   - |k| up to 10^18, both signs
#   posbig - k from 10^18 - 1000 to 10^18: the plain sum of all k passes 2^63 after 10 scrolls
#   negbig - the same, negative
#   mult   - k a multiple of n, plus or minus a small step
#   short  - k from 1..9 (a short line, so a test with 10^5 scrolls stays small)
# Mix: even (1/3 each), rot (90% scrolls), ask (20% scroll, 20% change, 60% read).
# There is always at least 1 read: if none came out, the last command becomes a read.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "big"
kmode = args[4] if len(args) > 4 else "small"
mix = args[5] if len(args) > 5 else "even"
rng = random.Random(seed)
KMAX, VMAX = 10**18, 10**9


def value():
    if vmode == "small":
        return rng.randint(0, 9)
    if vmode == "neg":
        return -rng.randint(1, VMAX)
    return rng.randint(-VMAX, VMAX)


def scroll():
    if kmode == "huge":
        return rng.randint(-KMAX, KMAX)
    if kmode == "posbig":
        return rng.randint(KMAX - 1000, KMAX)
    if kmode == "negbig":
        return -rng.randint(KMAX - 1000, KMAX)
    if kmode == "mult":
        return n * rng.randint(-(KMAX // n), KMAX // n) + rng.randint(-1, 1)
    if kmode == "short":
        return rng.randint(1, 9)
    return rng.randint(-2 * n, 2 * n)


if vmode == "distinct":
    vals = list(range(1, n + 1))
    rng.shuffle(vals)
else:
    vals = [value() for _ in range(n)]
weights = {"even": (1, 1, 1), "rot": (18, 1, 1), "ask": (1, 1, 3)}[mix]
cmds, reads = [], 0
for _ in range(q):
    t = rng.choices((1, 2, 3), weights)[0]
    if t == 1:
        k = max(-KMAX, min(KMAX, scroll()))
        cmds.append(f"1 {k}")
    elif t == 2:
        cmds.append(f"2 {rng.randint(1, n)} {value() if vmode != 'distinct' else rng.randint(1, n)}")
    else:
        cmds.append(f"3 {rng.randint(1, n)}")
        reads += 1
if reads == 0:
    cmds[-1] = f"3 {rng.randint(1, n)}"
print(f"{n} {q}")
print(" ".join(map(str, vals)))
print("\n".join(cmds))
