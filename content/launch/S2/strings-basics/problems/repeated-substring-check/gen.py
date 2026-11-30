# Args: seed t lo hi [mode]. Prints one test: t words of small letters, each of length lo..hi.
# The caller keeps the sum of squared lengths at most 10^7.
# Modes: block (default: a random block repeated, so the answer is a real divisor or smaller),
#        random (random letters from a, b, c: the answer is usually n), near (a repeated block
#        with one letter changed), unary (one letter repeated), nested (a block that is itself
#        repeated, such as (ab)(ab) repeated: catches "largest block" answers), mix (all of these).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "block"
rng = random.Random(seed)


def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def word(n, alpha):
    return "".join(rng.choice(alpha) for _ in range(n))


def make(n, kind):
    alpha = "abc" if rng.random() < 0.7 else "abcdefghijklmnopqrstuvwxyz"
    if kind == "random":
        return word(n, "ab" if rng.random() < 0.5 else "abc")
    if kind == "unary":
        return rng.choice("abcdefghijklmnopqrstuvwxyz") * n
    ds = divisors(n)
    p = rng.choice(ds)
    if kind == "nested":
        inner = [d for d in ds if p % d == 0]
        q = rng.choice(inner)
        block = word(q, alpha) * (p // q)
    else:
        block = word(p, alpha)
    s = list(block * (n // p))
    if kind == "near" and n >= 2:
        pos = rng.randrange(n)
        s[pos] = "z" if s[pos] != "z" else "y"
    return "".join(s)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    kind = mode if mode != "mix" else rng.choice(["block", "random", "near", "unary", "nested"])
    lines.append(make(n, kind))
print("\n".join(lines))
