# Args: seed q mode. Prints one test: "q", then q lines "a b c".
# Size note: q <= 2 * 10^4 with a up to 19 digits and b, c up to 10 digits is at most about 840 KB, so the
# largest tests reach every stated limit at once.
# mode (how a, b, c are drawn):
#   rand   - a in 0..10^18, b and c in 0..10^9
#   small  - a in 0..10^18, b in 0..10^9, c in 0..6 (b^c stays small enough for the brute force)
#   tiny   - a, b, c in 0..10
#   zero   - the 0 cases: a a multiple of 1000000007 (0 included), b in {0, 1, small}, c in {0, 1, small}
#   bigc   - c in 9 * 10^8..10^9 (the most work for computing b^c by repeated multiplication)
#   minus1 - a = k * 1000000007 + 1000000006 (that is -1), b odd, c small: every answer is 1000000006
#   legendre - b = 500000003 = (M - 1) / 2, c = 1: the answer is 1 or M - 1 (or 0) by whether a is a square
#   shifted - a = k * 1000000006 + small (catches a reduced mod M - 1 instead of M)
#   mixed  - each query picks one of rand, zero, minus1, small
#   maxall - a, b, c all near their limits
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 1000000007
A, B = 10**18, 10**9


def one(m):
    if m == "rand":
        return rng.randint(0, A), rng.randint(0, B), rng.randint(0, B)
    if m == "small":
        return rng.randint(0, A), rng.randint(0, B), rng.randint(0, 6)
    if m == "tiny":
        return rng.randint(0, 10), rng.randint(0, 10), rng.randint(0, 10)
    if m == "zero":
        a = M * rng.randint(0, A // M)
        b = rng.choice([0, 0, 1, rng.randint(2, 20)])
        c = rng.choice([0, 1, rng.randint(2, 8)])
        return a, b, c
    if m == "bigc":
        return rng.randint(0, A), rng.randint(2, B), rng.randint(9 * 10**8, B)
    if m == "minus1":
        a = M * rng.randint(0, A // M - 1) + M - 1
        return a, rng.randrange(1, B, 2), rng.randint(0, 6)
    if m == "legendre":
        return rng.randint(0, A), 500000003, 1
    if m == "shifted":
        a = (M - 1) * rng.randint(1, A // (M - 1) - 1) + rng.randint(0, 20)
        return a, rng.randint(2, B), rng.randint(1, B)
    if m == "mixed":
        return one(rng.choice(["rand", "zero", "minus1", "small"]))
    if m == "maxall":
        return rng.randint(A - 10**6, A), rng.randint(B - 1000, B), rng.randint(B - 1000, B)
    raise SystemExit("unknown mode " + m)


lines = [str(q)]
for _ in range(q):
    a, b, c = one(mode)
    lines.append(f"{a} {b} {c}")
sys.stdout.write("\n".join(lines) + "\n")
