# Args: seed nlo nhi vmax [mode]. Prints n numbers (nlo <= n <= nhi), each not 0 and with |x| <= vmax,
# spread over lines of 1 to 8 numbers, and then the closing 0.
# Modes: any (default), pos (all > 0), neg (all < 0), max (all equal to vmax), min (all equal to -vmax),
# cancel (pairs x, -x so the sum is 0), lines (one number per line).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vmax = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
nums = []
while len(nums) < n:
    if mode == "max":
        x = vmax
    elif mode == "min":
        x = -vmax
    else:
        x = rng.randint(1, vmax)
        if mode == "neg" or (mode not in ("pos",) and rng.random() < 0.5):
            x = -x
    nums.append(x)
    if mode == "cancel" and len(nums) < n:
        nums.append(-x)
nums.append(0)
out = []
i = 0
while i < len(nums):
    k = 1 if mode == "lines" else rng.randint(1, 8)
    out.append(" ".join(str(v) for v in nums[i:i + k]))
    i += k
print("\n".join(out))
