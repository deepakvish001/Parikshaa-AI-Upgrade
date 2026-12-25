# Args: seed t lo hi [mode]. Prints one test: t queries "n k" with n in lo..hi and 1 <= k <= 2^n - 1.
# The lists that start with j (among lists of lo..n) number 2^(n - j).
# Modes:
#   random  (default) k uniform in 1..2^n - 1: most answers are long-ish random lists.
#   bound   a random list L, then k is its rank, or the rank of a neighbour: the last list of a
#           block and the first of the next ([j] alone), where off-by-one mistakes show.
#   ends    k is 1, 2^n - 1, 2^(n-1) (the last list starting with 1) or 2^(n-1) + 1 (the list [2]).
#   power   k is 2^m - 1, 2^m or 2^m + 1: exactly at block ends, where > and >= differ.
#   precise the rank of a random list with k above 2^53 (n >= 55), where a double loses the low bits.
#   short   k is the rank of a list of 1 to 3 numbers, often ending with n.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= t <= 1000 and 1 <= lo <= hi <= 60


def rank(n, lst):
    """1-based position of the increasing list lst among the non-empty lists of 1..n."""
    r, start = 0, 1
    for x in lst:
        for j in range(start, x):
            r += 1 << (n - j)
        r += 1  # the list that ends at x
        start = x + 1
    return r


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    top = (1 << n) - 1
    if mode == "random":
        k = rng.randint(1, top)
    elif mode == "bound":
        size = rng.randint(1, n)
        lst = sorted(rng.sample(range(1, n + 1), size))
        if rng.random() < 0.5 and lst[-1] != n:
            lst.append(n)
        k = rank(n, lst) + rng.choice((-1, 0, 0, 1))
        k = min(max(k, 1), top)
    elif mode == "ends":
        k = rng.choice([1, top, 1 << (n - 1), min(top, (1 << (n - 1)) + 1)])
    elif mode == "power":
        k = (1 << rng.randint(1, n - 1 if n > 1 else 1)) + rng.choice((-1, 0, 1))
        k = min(max(k, 1), top)
    elif mode == "precise":
        assert n >= 55
        k = rng.randint((1 << 53) + 1, top) | 1
    elif mode == "short":
        size = rng.randint(1, min(3, n))
        lst = sorted(rng.sample(range(1, n + 1), size))
        if rng.random() < 0.6:
            lst[-1] = n if n not in lst[:-1] else lst[-1]
            lst = sorted(set(lst))
        k = rank(n, lst)
    else:
        raise SystemExit("unknown mode " + mode)
    assert 1 <= k <= top
    lines.append(f"{n} {k}")
print("\n".join(lines))
