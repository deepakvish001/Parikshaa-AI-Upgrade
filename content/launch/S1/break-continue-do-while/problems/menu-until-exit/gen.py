# Args: seed nlo nhi vmax mode. Prints n choices (nlo <= n <= nhi), none of them 0 and each with |x| <= vmax,
# spread over lines of 1 to 8 numbers, and then the closing 0.
# Modes: any (about 7 in 10 are 1, 2 or 3; the rest are other numbers), valid (only 1, 2, 3),
# invalid (never 1, 2 or 3), three (all 3), max (all vmax), min (all -vmax), near (from -5 to 5).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vmax = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)


def other():
    while True:
        x = rng.randint(-vmax, vmax)
        if x not in (0, 1, 2, 3):
            return x


nums = []
for i in range(n):
    if mode == "valid":
        x = rng.randint(1, 3)
    elif mode == "invalid":
        x = other()
    elif mode == "three":
        x = 3
    elif mode == "max":
        x = vmax
    elif mode == "min":
        x = -vmax
    elif mode == "near":
        x = rng.choice([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5])
    else:
        x = rng.randint(1, 3) if rng.random() < 0.7 else other()
    nums.append(x)
nums.append(0)
out = []
i = 0
while i < len(nums):
    k = rng.randint(1, 8)
    out.append(" ".join(str(v) for v in nums[i:i + k]))
    i += k
print("\n".join(out))
