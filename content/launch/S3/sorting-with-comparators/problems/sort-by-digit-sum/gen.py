# Args: seed n mode. Prints one test.
# Modes:
#   small  - values 0..300: many equal digit sums (the brute checks these)
#   random - values of 1..19 digits up to 10^18
#   ties   - every value has digit sum 10 and 1..18 digits, in random order
#            (breaks ties by input order and ties compared as strings)
#   big    - values from 10^17 to 10^18, all far above 2^32 (breaks 32-bit reading)
#   dup    - only a few different values, each many times
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**18


def with_digit_sum(total, length):
    # a number with exactly `length` digits (no leading zero) whose digits add up to `total`
    while True:
        digits = [0] * length
        digits[0] = 1
        left = total - 1
        while left > 0:
            i = rng.randrange(length)
            if digits[i] < 9:
                digits[i] += 1
                left -= 1
        return int("".join(map(str, digits)))


def one():
    if mode == "small":
        return rng.randint(0, 300)
    if mode == "ties":
        return with_digit_sum(10, rng.randint(2, 18))
    if mode == "big":
        return rng.randint(10**17, TOP)
    if mode == "dup":
        return rng.choice([0, 7, 70, 16, 999999999999999999, TOP, 123456789012345678])
    length = rng.randint(1, 19)
    if length == 19:
        return TOP
    return rng.randint(10 ** (length - 1) if length > 1 else 0, 10**length - 1)


values = [one() for _ in range(n)]
print(n)
print(" ".join(map(str, values)))
