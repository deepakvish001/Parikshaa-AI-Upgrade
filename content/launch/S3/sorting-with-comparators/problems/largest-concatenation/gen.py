# Args: seed n mode. Prints one test. The total number of digits stays at most 5 * 10^5.
# Modes:
#   small  - numbers from a small pool full of prefixes (9, 98, 989, 8, 89, 0, 10, 1, 101 ...) (brute checks these)
#   random - numbers of 1..9 digits
#   prefix - numbers made from a few short patterns repeated or cut ("12", "121", "1212", "12121" ...)
#   zeros  - mostly 0; with an even seed every number is 0
#   long   - a few numbers of up to 10^5 digits plus short ones
#   fives  - every number has 5 digits (n = 10^5 gives the largest total)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BUDGET = 500000


def rand_digits(k):
    return str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(k - 1))


nums = []
used = 0
for i in range(n):
    left = BUDGET - used - (n - i - 1)  # keep at least 1 digit for every number still to come
    if mode == "small":
        s = rng.choice(["9", "98", "989", "8", "89", "0", "10", "1", "101", "11", "110", "99", "90"])
    elif mode == "prefix":
        pat = rng.choice(["12", "121", "34", "343", "9", "98"])
        s = (pat * 8)[: rng.randint(1, 12)]
        if s[0] == "0":
            s = "1"
    elif mode == "zeros":
        s = "0" if seed % 2 == 0 or rng.random() < 0.8 else rand_digits(rng.randint(1, 3))
    elif mode == "long":
        if i < 4:
            s = rand_digits(min(100000, left))
        else:
            s = rand_digits(rng.randint(1, 3))
    elif mode == "fives":
        s = rand_digits(5)
    else:
        s = rand_digits(rng.randint(1, 9))
    if len(s) > left:
        s = s[:left]
    nums.append(s)
    used += len(s)
rng.shuffle(nums)
print(n)
print(" ".join(nums))
