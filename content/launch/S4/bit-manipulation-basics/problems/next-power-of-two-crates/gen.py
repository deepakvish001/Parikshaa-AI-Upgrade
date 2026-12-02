# Args: seed q mode. Prints one test: q, then the q order sizes x on 1 line.
# Size: q = 4 * 10^4 sizes of up to 19 digits is about 800 KB of input; that is why the
# statement stops q at 4 * 10^4.
# Modes:
#   random - x uniform in 1..10^18
#   small  - x in 1..2000
#   pow    - x is a power of two 2^0..2^59
#   near   - x is 2^k - 1, 2^k or 2^k + 1 for k in 1..59 (breaks floating-point log2)
#   high   - x in 2^31..10^18 (breaks an int shift for the answer)
#   mixed  - a mix of all the above
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**18


def one(m):
    if m == "small":
        return rng.randint(1, 2000)
    if m == "pow":
        return 1 << rng.randint(0, 59)
    if m == "near":
        k = rng.randint(1, 59)
        return min(TOP, max(1, (1 << k) + rng.choice([-1, 0, 1])))
    if m == "high":
        return rng.randint(2**31, TOP)
    return rng.randint(1, TOP)


xs = []
for _ in range(q):
    m = rng.choice(["random", "small", "pow", "near", "high"]) if mode == "mixed" else mode
    xs.append(one(m))
print(q)
print(" ".join(map(str, xs)))
