# Args: seed t lo hi [mode]. Prints one test: t numbers n with lo <= n <= hi.
# Modes: random (default, the digit count is random too), onedigit (1..9),
#        strong (a strong number, a neighbour of one, or one with its digits shuffled),
#        zeros (many 0 digits), mixed (half strong mode, half random).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
STRONG = [1, 2, 145, 40585]


def clamp(x):
    return max(lo, min(hi, x))


def random_n():
    d = rng.randint(1, len(str(hi)))
    return clamp(rng.randint(10 ** (d - 1), 10 ** d - 1))


def strong_like():
    s = rng.choice(STRONG)
    r = rng.random()
    if r < 0.4:
        return clamp(s)
    if r < 0.7:
        return clamp(s + rng.choice([-10, -1, 1, 10]))
    digits = list(str(s))
    rng.shuffle(digits)
    if digits[0] == "0":
        digits.reverse()
    return clamp(int("".join(digits)))


out = [str(t)]
for k in range(t):
    if mode == "onedigit":
        n = rng.randint(max(lo, 1), min(hi, 9))
    elif mode == "strong" or (mode == "mixed" and k % 2 == 0):
        n = strong_like()
    elif mode == "zeros":
        d = rng.randint(2, len(str(hi)))
        digits = [str(rng.randint(1, 9))] + [("0" if rng.random() < 0.6 else str(rng.randint(1, 9))) for _ in range(d - 1)]
        n = clamp(int("".join(digits)))
    else:
        n = random_n()
    out.append(str(n))
print("\n".join(out))
