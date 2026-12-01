# Args: seed q L mode. Prints one test: q, then q lines "s t" of equal length.
# Lengths are random in 1..L ("long" uses exactly L). Keep q * L <= 4 * 10^5.
# About half the pairs are YES (t is s under a random 1-to-1 letter rule). The NO pairs:
#   mix   - any of the 3 kinds below
#   inj   - 2 letters of s go to the same letter of t (catches a check of s -> t only)
#   freq  - t has the same letter counts as a YES answer, but repeats in other places
#           (catches comparing letter counts only)
#   flip  - 1 position of a YES answer changed to another letter
#   long  - like mix, every pair of length exactly L
# The alphabet of s is small (2..6 letters) for short pairs, so repeats are common.
import random
import string
import sys

args = sys.stdin.readline().split()
seed, q, L = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mix"
rng = random.Random(seed)
AZ = string.ascii_lowercase


def make_s(n):
    k = rng.randint(1, 26) if n > 30 and rng.random() < 0.5 else rng.randint(1, min(6, n) if n > 1 else 1)
    alpha = rng.sample(AZ, max(1, k))
    return "".join(rng.choice(alpha) for _ in range(n))


def bijection():
    p = list(AZ)
    rng.shuffle(p)
    return dict(zip(AZ, p))


def apply(m, s):
    return "".join(m[c] for c in s)


def no_inj(s):
    used = sorted(set(s))
    if len(used) < 2:
        return None
    x, y = rng.sample(used, 2)
    m = bijection()
    m[y] = m[x]
    return apply(m, s)


def no_freq(s):
    t = list(apply(bijection(), s))
    for _ in range(20):
        rng.shuffle(t)
        u = "".join(t)
        if not same(s, u):
            return u
    return None


def no_flip(s):
    t = list(apply(bijection(), s))
    i = rng.randrange(len(t))
    t[i] = rng.choice([c for c in AZ if c != t[i]])
    u = "".join(t)
    return u if not same(s, u) else None


def same(s, t):
    f, b = {}, {}
    for x, y in zip(s, t):
        if f.setdefault(x, y) != y or b.setdefault(y, x) != x:
            return False
    return True


kinds = {"inj": [no_inj], "freq": [no_freq], "flip": [no_flip]}.get(mode, [no_inj, no_freq, no_flip])
lines = [str(q)]
for _ in range(q):
    n = L if mode == "long" else rng.randint(1, L)
    s = make_s(n)
    t = None
    if rng.random() < 0.5:
        for k in rng.sample(kinds, len(kinds)):
            t = k(s)
            if t is not None:
                break
    if t is None:
        t = apply(bijection(), s)
    lines.append(f"{s} {t}")
print("\n".join(lines))
