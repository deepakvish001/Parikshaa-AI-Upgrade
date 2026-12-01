# Args: seed q mode. Prints one test: q, then q numbers x (0 <= x <= 10^18), 1 per line.
# Modes:
#   small - x from 0 to 200 (1-digit numbers, 9, 18, 99 and friends come up often)
#   random - x with a random number of digits, from 1 to 19
#   big   - x from 10^17 to 10^18 (none fits in an int)
#   nines - only multiples of 9 (the final digit is always 9, or 0 for x = 0)
#   three - numbers that need 3 steps (the first digit sum is 109, 118, 119, ... )
#   mixed - all of the above, mixed
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
T = 10**18
SUMS3 = [s for s in range(100, 163) if sum(map(int, str(s))) >= 10]


def with_digit_sum(s):
    # an 18-digit (or shorter) number whose digits add up to s, s <= 162
    digits = []
    left = s
    while left > 0:
        d = min(9, left)
        digits.append(d)
        left -= d
    while len(digits) < 18 and rng.random() < 0.5:
        digits.append(0)
    rng.shuffle(digits)
    if digits[0] == 0:
        digits.sort(reverse=True)
    return int("".join(map(str, digits)))


def one(m):
    if m == "small":
        return rng.randint(0, 200)
    if m == "big":
        return rng.randint(T // 10, T)
    if m == "nines":
        return 9 * rng.randint(0, T // 9)
    if m == "three":
        return with_digit_sum(rng.choice(SUMS3))
    if m == "mixed":
        return one(rng.choice(["small", "random", "big", "nines", "three"]))
    return rng.randint(0, 10 ** rng.randint(1, 18))


xs = [one(mode) for _ in range(q)]
print(q)
print("\n".join(map(str, xs)))
