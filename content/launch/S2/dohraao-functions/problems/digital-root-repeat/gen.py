# Args: seed t lo hi [mode]. Prints one test: t numbers n with lo <= n <= hi.
# Modes: random (default, the digit count is random too), onedigit (0..9), nines (999...9),
#        powers (10^k), three (18-digit numbers that need 3 rounds).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
# Digit sums s (s <= 162) whose own digit sum is still 10 or more: n with such a sum needs 3 rounds.
THREE = [s for s in range(10, 163) if sum(map(int, str(s))) >= 10]


def clamp(x):
    return max(lo, min(hi, x))


out = [str(t)]
for _ in range(t):
    if mode == "onedigit":
        n = rng.randint(max(lo, 0), min(hi, 9))
    elif mode == "nines":
        n = clamp(10 ** rng.randint(1, 18) - 1)
    elif mode == "powers":
        n = clamp(10 ** rng.randint(0, 18))
    elif mode == "three":
        s = rng.choice(THREE)
        digits = [0] * 18
        left = s
        while left > 0:
            k = rng.randrange(18)
            if digits[k] < 9:
                digits[k] += 1
                left -= 1
        n = clamp(int("".join(map(str, digits))))
    else:
        d = rng.randint(1, len(str(hi)))
        n = clamp(rng.randint(10 ** (d - 1) if d > 1 else 0, 10 ** d - 1))
    out.append(str(n))
print("\n".join(out))
