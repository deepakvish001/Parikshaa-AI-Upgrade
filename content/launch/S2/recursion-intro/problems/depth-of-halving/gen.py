# Args: seed t lo hi [mode]. Prints one test: t numbers n in lo..hi (hi <= 10^18).
# Modes: random (default), pow2 (powers of two in lo..hi), ones (numbers with many 1 bits:
#        2^k - 1 and the largest-step numbers below hi), small (n in lo..hi but mixed with 1, 2, 3).
# Every n is checked: f(n) = (bits - 1) + (ones - 1) is at most 118, so the stack is at most 119 frames.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def f(n):
    return (n.bit_length() - 1) + (bin(n).count("1") - 1)


def many_ones():
    # Start from a random number and set random bits to 1 while it stays within lo..hi.
    n = rng.randint(lo, hi)
    for _ in range(80):
        b = rng.randrange(0, hi.bit_length())
        m = n | (1 << b)
        if lo <= m <= hi:
            n = m
    return n


nums = []
for _ in range(t):
    if mode == "pow2":
        ks = [k for k in range(0, 61) if lo <= 2**k <= hi]
        n = 2 ** rng.choice(ks)
    elif mode == "ones":
        n = many_ones()
    elif mode == "small" and rng.random() < 0.3:
        n = rng.choice([1, 2, 3])
    else:
        n = rng.randint(lo, hi)
    assert 1 <= n <= 10**18 and f(n) <= 118
    nums.append(n)
print("\n".join([str(t)] + [str(n) for n in nums]))
