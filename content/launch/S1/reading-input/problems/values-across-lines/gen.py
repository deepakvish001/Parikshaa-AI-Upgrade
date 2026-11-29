# Args: seed lo hi. Prints 4 readings from lo to hi in a messy layout:
# several on one line, blank lines between, extra spaces before and after.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
seps = [" ", "  ", "   ", "\n", "\n\n", " \n  ", "\n\n\n", "  \n\n "]
heads = ["", "", "\n", "  ", "\n\n "]
tails = ["\n", "\n", "  \n", "\n\n"]
nums = [rng.randint(lo, hi) for _ in range(4)]
out = rng.choice(heads) + str(nums[0])
for x in nums[1:]:
    out += rng.choice(seps) + str(x)
out += rng.choice(tails)
sys.stdout.write(out)
