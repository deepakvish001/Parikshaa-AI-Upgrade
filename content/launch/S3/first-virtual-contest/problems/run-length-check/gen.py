# Args: seed t mode. Prints one test: t, then for each wagon list a line with s and a
# line with the clerk's code c.
# Modes:
#   small - s has 1 to 8 letters from a and b; c is the right code or a small change
#           of it (the brute checks every case)
#   mix   - about 10^5 letters of s in all, split over t lists; c is right or changed
#   yes   - like mix, but c is always the right code
#   long  - every run has 10 or more wagons; c is the right code (2-digit counts and more)
#   split - c writes 1 run as 2 groups of the same letter, like a1a2 (answer NO)
#   lead  - c writes 1 count with a leading zero, like a03 (answer NO)
#   zero  - c has 1 extra group with count 0, like b0 (answer NO)
#   huge  - c has 1 count with very many digits (answer NO)
#   one   - every run has length 1, so c is twice as long as s
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def runs_of(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append([s[i], j - i])
        i = j
    return out


def code_of(runs):
    return "".join(ch + str(k) for ch, k in runs)


def make_s(length, abc, minrun=1, maxrun=None):
    parts = []
    total = 0
    prev = ""
    while total < length:
        ch = rng.choice([x for x in abc if x != prev] or abc)
        hi = maxrun if maxrun else max(minrun, rng.choice([1, 2, 3, 5, 12, 40]))
        k = rng.randint(minrun, max(minrun, hi))
        k = min(k, length - total) if length - total >= minrun or not parts else k
        if k <= 0:
            break
        parts.append(ch * k)
        total += k
        prev = ch
    s = "".join(parts)[:length]
    return s


def change(runs, kind):
    """Return a wrong code made from the right runs."""
    r = [list(x) for x in runs]
    p = rng.randrange(len(r))
    if kind == "split" and any(k >= 2 for _, k in r):
        cand = [i for i, (_, k) in enumerate(r) if k >= 2]
        p = rng.choice(cand)
        ch, k = r[p]
        a = rng.randint(1, k - 1)
        return code_of(r[:p]) + ch + str(a) + ch + str(k - a) + code_of(r[p + 1:])
    if kind == "lead":
        return code_of(r[:p]) + r[p][0] + "0" * rng.randint(1, 2) + str(r[p][1]) + code_of(r[p + 1:])
    if kind == "zero":
        ch = rng.choice("abcxyz")
        q = rng.randint(0, len(r))
        return code_of(r[:q]) + ch + "0" + code_of(r[q:])
    if kind == "huge":
        return code_of(r[:p]) + r[p][0] + "9" * rng.randint(12, 30) + code_of(r[p + 1:])
    if kind == "count":
        r[p][1] = max(1, r[p][1] + rng.choice([-1, 1, 10, -10])) if r[p][1] > 1 else r[p][1] + rng.choice([1, 9])
        return code_of(r)
    if kind == "letter":
        r[p][0] = rng.choice([c for c in "abcz" if c != r[p][0]])
        return code_of(r)
    if kind == "dropcount":
        c = code_of(r[:p]) + r[p][0] + code_of(r[p + 1:])
        return c
    if kind == "order" and len(r) >= 2:
        r.reverse()
        return code_of(r)
    return code_of(r)


def one(length, kind, abc):
    if kind == "long":
        s = make_s(length, abc, minrun=10, maxrun=rng.choice([10, 15, 99, 150, 1000]))
        runs = runs_of(s)
        if runs and runs[-1][1] < 10:
            s = s[:len(s) - runs[-1][1]] if len(runs) > 1 else runs[0][0] * 10
        return s, code_of(runs_of(s))
    if kind == "one":
        s = "".join(abc[k % 2] for k in range(length)) if rng.random() < 0.5 else make_s(length, abc, 1, 1)
        return s, code_of(runs_of(s))
    s = make_s(length, abc)
    runs = runs_of(s)
    if kind == "yes":
        return s, code_of(runs)
    if kind in ("split", "lead", "zero", "huge"):
        return s, change(runs, kind)
    k = rng.choice(["yes", "yes", "split", "lead", "zero", "count", "letter", "dropcount", "order"])
    return s, change(runs, k)


tests = []
if mode == "small":
    for _ in range(t):
        s = "".join(rng.choice("ab") for _ in range(rng.randint(1, 8)))
        k = rng.choice(["yes", "yes", "split", "lead", "zero", "count", "letter", "dropcount", "order"])
        tests.append((s, change(runs_of(s), k)))
else:
    budget = max(1, (200000 - 40 * t) // 2)
    each = max(1, budget // t)
    for _ in range(t):
        abc = rng.choice(["ab", "abc", "xyz", "abcdefghijklmnopqrstuvwxyz"])
        length = each if mode != "mix" else rng.randint(1, each)
        if mode == "long":
            length = max(length, 10)
        tests.append(one(length, mode, abc))
lines = [str(t)]
for s, c in tests:
    lines.append(s)
    lines.append(c)
print("\n".join(lines))
