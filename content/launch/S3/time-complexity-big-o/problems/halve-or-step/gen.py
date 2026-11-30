# Args: seed t mode. Prints one test.
# Modes: random (n with a random bit length 1..60, at most 10^18), small (n in 1..1000),
# big (n in 9*10^17..10^18), dense (n with almost every bit set: the longest answers),
# pow (powers of two, their neighbours and 2^k - 1), int (n just above 2^31 - 1: breaks a 32-bit read).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
NMAX = 10 ** 18


def one():
    if mode == "small":
        return rng.randint(1, 1000)
    if mode == "big":
        return rng.randint(9 * 10 ** 17, NMAX)
    if mode == "int":
        return rng.randint(2 ** 31, 2 ** 40)
    if mode == "dense":
        while True:
            bits = rng.randint(50, 60)
            n = (1 << bits) - 1
            for _ in range(rng.randint(0, 3)):
                n &= ~(1 << rng.randint(0, bits - 2))
            if n <= NMAX:
                return n
    if mode == "pow":
        k = rng.randint(1, 59)
        return min(NMAX, max(1, (1 << k) + rng.choice([-1, 0, 1])))
    bits = rng.randint(1, 60)
    return min(NMAX, rng.randint(1 << (bits - 1), (1 << bits) - 1))


ns = [one() for _ in range(t)]
print(len(ns))
print("\n".join(map(str, ns)))
