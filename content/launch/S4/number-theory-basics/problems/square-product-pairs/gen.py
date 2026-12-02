# Args: seed n mode. Prints one test: n, then the n values on 1 line.
# Size: n = 10^5 values of up to 7 digits is at most 800 KB, under the 900 KB cap.
# mode (the values):
#   rand    - uniform in 1..10^6 (few pairs)
#   small   - uniform in 1..50 (many pairs)
#   few     - (one of 6 square-free parts) * (a random square), up to 10^6: big groups
#   squares - perfect squares only: every pair counts
#   same    - every value equal: n * (n - 1) / 2 pairs, over 2^31 - 1 for n = 10^5
#   p4      - values with a prime to the 4th or 6th power, such as 16, 48, 81, 64: core is easy to get wrong
#   radical - values that share primes with different exponents, such as 2, 8, 12, 18, 24
#   bigprime- (a prime near 10^6, or 1) times small squares where it fits: large square-free parts
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**6


def times_square(base):
    k = rng.randint(1, max(1, int((M // base) ** 0.5)))
    while base * k * k > M:
        k -= 1
    return base * k * k


def one():
    if mode == "rand":
        return rng.randint(1, M)
    if mode == "small":
        return rng.randint(1, 50)
    if mode == "few":
        return times_square(rng.choice([1, 2, 3, 5, 6, 30]))
    if mode == "squares":
        return rng.randint(1, 1000) ** 2
    if mode == "p4":
        return rng.choice([16, 48, 81, 64, 162, 625, 256, 1296, 4, 1, 3, 9, 2, 32, 729, 2401])
    if mode == "radical":
        return rng.choice([2, 8, 12, 18, 24, 6, 54, 72, 3, 27, 50, 20, 10, 40, 90, 250])
    if mode == "bigprime":
        return rng.choice([999983, 999979, 1, 4, 999983, 249989, 9, 249989 * 4])
    raise SystemExit("unknown mode " + mode)


if mode == "same":
    v = rng.choice([1, 4, 7, 999983, 1000000])
    a = [v] * n
else:
    a = [one() for _ in range(n)]
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
