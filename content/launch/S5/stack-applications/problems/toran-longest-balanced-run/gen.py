# Args: seed t total mode. Prints t bead strings whose lengths add up to about total (at most 200000).
# Modes:
#   random    balanced pieces of random length glued with single wrong beads (default)
#   noise     every bead random: short balanced stretches only
#   pairs     ()[]{}()... almost all balanced: the start-by-start scan runs out of time
#   deep      long nested runs like ([{([{...}])}]) with a few wrong beads
#   swap      balanced pieces where some closer is replaced by a closer of another kind
#   ties      several balanced pieces of the same length, separated by wrong beads
#   orphan    balanced pieces with lone closers between them: )()()]{}{}{}...
#   open      balanced pieces with unmatched openers between them: ((()()[()()...
#   onekind   only ( and ), plus a few beads of other kinds that break it
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
total = min(total, 200000)
PAIRS = ["()", "[]", "{}"]


def balanced(m, kinds=3, deep=False):
    # A random balanced string with m pairs, built with an explicit stack.
    out, st, opened = [], [], 0
    while opened < m or st:
        if opened < m and (not st or (rng.random() < (0.8 if deep else 0.5))):
            p = PAIRS[rng.randrange(kinds)]
            out.append(p[0])
            st.append(p[1])
            opened += 1
        else:
            out.append(st.pop())
    return "".join(out)


def bad():
    return rng.choice([")", "]", "}", "(", "[", "{"])


def make(n):
    if n <= 0:
        return bad()
    if mode == "noise":
        return "".join(rng.choice("()[]{}") for _ in range(n))
    if mode == "pairs":
        s = "".join(rng.choice(PAIRS) for _ in range(n // 2))
        if rng.random() < 0.5 and len(s) > 4:
            k = rng.randrange(len(s))
            s = s[:k] + bad() + s[k + 1:]
        return s or bad()
    if mode == "ties":
        size = rng.randint(1, max(1, min(20, n // 6)))
        parts = []
        length = 0
        while length + 2 * size + 1 <= n:
            parts.append(balanced(size))
            parts.append(rng.choice([")", "]", "}"]))
            length += 2 * size + 1
        return "".join(parts) or bad()
    if mode == "onekind":
        s = balanced(max(1, n // 2), kinds=1)
        chars = list(s)
        for _ in range(max(1, n // 50)):
            chars[rng.randrange(len(chars))] = rng.choice("[]{}")
        return "".join(chars)
    if mode in ("orphan", "open"):
        parts, length = [], 0
        while length < n:
            sep = rng.choice(")]}" if mode == "orphan" else "([{") * rng.randint(1, 2)
            piece = "".join(balanced(rng.randint(1, 3)) for _ in range(rng.randint(1, 5)))
            parts.append(sep + piece)
            length += len(sep) + len(piece)
        return "".join(parts)[:n]
    out, length = [], 0
    while length < n:
        m = rng.randint(1, max(1, min((n - length) // 2, rng.choice([3, 10, 100, 10**6]))))
        piece = balanced(m, deep=(mode == "deep"))
        if mode == "swap" and rng.random() < 0.7:
            k = rng.randrange(len(piece))
            if piece[k] in ")]}":
                piece = piece[:k] + rng.choice([c for c in ")]}" if c != piece[k]]) + piece[k + 1:]
        out.append(piece)
        length += len(piece)
        if length < n:
            out.append(bad())
            length += 1
    s = "".join(out)
    return s[:n] if len(s) > n else s


lines = [str(t)]
each = max(1, total // t)
used = 0
for q in range(t):
    n = max(1, min(each, 200000 - used - (t - q - 1)))
    if mode != "pairs" and rng.random() < 0.2:
        n = rng.randint(1, n)
    s = make(n)[:max(1, 200000 - used - (t - q - 1))]
    used += len(s)
    lines.append(s)
print("\n".join(lines))
