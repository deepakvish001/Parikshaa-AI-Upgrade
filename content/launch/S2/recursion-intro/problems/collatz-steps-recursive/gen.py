# Args: seed t lo hi [mode]. Prints one test: t numbers n in lo..hi.
# Modes: random (default), long (only n whose path has at least 300 steps),
#        wide (only n whose path passes 2147483647: a known such start times a power of two,
#        because the path of 2m goes straight to m), ones (about a quarter of the n are 1).
# Every n's path is checked: it stays at most 600 steps (so at most 601 frames deep).
# Paths that pass 2147483647 are kept only when a 32-bit int version would never reach 1
# (so a 32-bit solution always crashes on such a test instead of sometimes printing a wrong count).
import random
import sys
from array import array

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
INT_MAX = 2**31 - 1

# Every start up to hi remembers its path's (steps, highest value), so a long-mode test
# (most random starts are rejected) walks each number once: about 1 s instead of 11 s.
KNOWN = hi + 1
known_steps = array("i", [-1]) * KNOWN
known_top = array("q", [0]) * KNOWN
known_steps[1], known_top[1] = 0, 1


def path(n):
    """(steps, highest value) of the path from n to 1."""
    trail = []
    while n >= KNOWN or known_steps[n] < 0:
        trail.append(n)
        n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps, top = known_steps[n], known_top[n]
    for m in reversed(trail):
        steps += 1
        top = max(top, m)
        if m < KNOWN:
            known_steps[m], known_top[m] = steps, top
    return steps, top


def wrap(x):
    x &= 0xFFFFFFFF
    return x - 2**32 if x >= 2**31 else x


def int32_ends(n):
    """Does the rule with Java/C int arithmetic (wrap-around, / and % toward zero) reach 1?"""
    seen = set()
    for _ in range(100000):
        if n == 1:
            return True
        if n in seen:
            return False  # a cycle without 1 (wrapped values fall into one)
        seen.add(n)
        if n % 2 == 0 if n >= 0 else (-n) % 2 == 0:
            n = int(n / 2)
        else:
            n = wrap(3 * n + 1)
    return False


def good(n):
    steps, top = path(n)
    assert steps <= 600
    if top > INT_MAX and int32_ends(n):
        return False
    if mode == "long":
        return steps >= 300
    if mode == "wide":
        return top > INT_MAX
    return True


WIDE = [113383, 134379, 138367, 151177, 159487, 161439, 161535, 170075, 184489, 191335,
        201569, 204015, 207551, 212649, 213103, 226767, 239231, 242159, 242303]

lines = [str(t)]
for _ in range(t):
    if mode == "wide":
        n = rng.choice(WIDE)
        while n * 2 <= hi and rng.random() < 0.5:
            n *= 2
        assert lo <= n <= hi and good(n)
    elif mode == "ones" and rng.random() < 0.25:
        n = 1
    else:
        n = rng.randint(lo, hi)
        while not good(n):
            n = rng.randint(lo, hi)
    lines.append(str(n))
print("\n".join(lines))
