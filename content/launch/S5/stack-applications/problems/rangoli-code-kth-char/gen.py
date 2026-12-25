# Args: seed t total mode. Prints t lines "s p"; the codes s add up to about total characters (at most 200000).
# Modes:
#   small   decoded length at most a few thousand (safe for the brute force), small multipliers
#   random  letters and blocks mixed, multipliers 1..30, lengths can grow large
#   big     multipliers with 2 and 3 digits (10..999), lengths far past 10^18
#   deep    one chain of nested blocks, tens of thousands of levels: 2[a3[b2[c...]]]
#   wide    many sibling blocks side by side at one level: 3[ab]12[c]7[de]...
#   edge    very long codes like big[big[...ab]c] where p is a block boundary (a multiple of an inner
#           length, or one before or after it), far past 2^53
# The position p is picked from the true (capped) length: inside the string most of the time, sometimes the
# last character, a multiple of a block length, or just past the end (answer '-').
import random
import sys

CAP = 2 * 10**18
args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
total = min(total, 200000)


def letters(a, b):
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:rng.randint(2, 26)]) for _ in range(rng.randint(a, b)))


def mult():
    if mode == "big":
        return rng.randint(10, 999)
    if mode == "small":
        return rng.randint(1, 4)
    r = rng.random()
    return rng.randint(1, 3) if r < 0.5 else rng.randint(4, 30) if r < 0.9 else rng.randint(100, 999)


def length(s):
    stack, cur, k = [], 0, 0
    for c in s:
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == "[":
            stack.append((cur, k))
            cur, k = 0, 0
        elif c == "]":
            b, m = stack.pop()
            cur = min(CAP, b + min(CAP, m * cur))
        else:
            cur = min(CAP, cur + 1)
    return cur


def make_tree(target):
    # A grammar walk with an explicit stack of open blocks (no recursion).
    out, depth, size = [], 0, 0
    p_open = 0.25 if mode != "wide" else 0.3
    while size < target or depth > 0:
        r = rng.random()
        last_open = out and out[-1].endswith("[")
        if size < target and r < p_open and (mode != "wide" or depth == 0):
            piece = f"{mult()}["
            depth += 1
        elif depth > 0 and not last_open and (size >= target or r < 0.45):
            piece = "]"
            depth -= 1
        else:
            piece = letters(1, 3)
        out.append(piece)
        size += len(piece)
    return "".join(out)


def make_deep(target):
    parts, size, level = [], 0, 0
    while size + 12 < target:
        piece = letters(0, 1) + f"{mult()}["
        parts.append(piece)
        size += len(piece) + 1
        level += 1
    parts.append(letters(1, 2))
    tail = []
    for _ in range(level):
        tail.append("]" + letters(0, 1) if rng.random() < 0.3 else "]")
    return "".join(parts) + "".join(tail)


def make_small(target):
    while True:
        s = make_tree(target)
        if length(s) <= 3000:
            return s
        target = max(1, target - 1)


def pick_p(L):
    r = rng.random()
    if r < 0.08:
        return min(10**18, L + rng.randint(1, 5)) if L < 10**18 else 10**18
    if r < 0.15:
        return min(L, 10**18)
    if r < 0.25:
        return min(L, 10**18, rng.choice([1, 2, 3]))
    hi = min(L, 10**18)
    if hi > 10**6 and rng.random() < 0.6:
        return rng.randint(hi // 2, hi)
    return rng.randint(1, hi)


def make_edge():
    # nested blocks with a decoded length between 2^54 and 10^18, and p next to the end of a copy
    while True:
        s, size = letters(2, 3), 0
        size = len(s)
        while size < 2**55:
            k, tail = rng.randint(2, 999), letters(1, 2)
            prev_s, prev_size = s, size
            s, size = f"{k}[{s}]{tail}", k * size + len(tail)
        if size <= 10**18:
            break
    copy = prev_size
    p = copy * rng.randint(k // 2, k) + rng.choice([-1, 0, 0, 1])
    return s, max(1, min(p, size))


lines = [str(t)]
if mode == "edge":
    for q in range(t):
        s, p = make_edge()
        lines.append(f"{s} {p}")
    t = 0
each = max(1, total // max(1, t))
used = 0
for q in range(t):
    target = max(1, min(each, 200000 - used - (t - q - 1) * 12))
    while True:
        if mode == "small":
            s = make_small(min(target, 40))
        elif mode == "deep":
            s = make_deep(target)
        else:
            s = make_tree(target)
        if used + len(s) <= 200000 - (t - q - 1) * 12 and len(s) <= max(target * 11 // 10, target + 10):
            break
        target = max(1, target * 9 // 10)
    used += len(s)
    L = length(s)
    p = pick_p(L)
    if p > 10**18:
        p = 10**18
    lines.append(f"{s} {p}")
print("\n".join(lines))
