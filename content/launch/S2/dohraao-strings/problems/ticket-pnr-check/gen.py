# Args: seed t [mode]. Prints one test: t, then t PNR strings, one per line.
# Modes: random (default, every kind mixed), valid (mostly valid), short (many strings shorter than 10, mostly digits),
#        long (many strings longer than 10, some starting with letters), letters (length 10 with a non-digit),
#        zero (checksums where the first 9 digits add up to a multiple of 10).
import random
import sys

args = sys.stdin.readline().split()
seed, t = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
digits = "0123456789"
others = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-/#.@O"


def nine():
    return "".join(rng.choice(digits) for _ in range(9))


def valid():
    s = nine()
    return s + str(sum(int(c) for c in s) % 10)


def bad_sum():
    s = nine()
    good = sum(int(c) for c in s) % 10
    return s + str((good + rng.randint(1, 9)) % 10)


def zero_sum():
    while True:
        s = nine()
        if sum(int(c) for c in s) % 10 == 0:
            return s + str(rng.randint(0, 9))


def short():
    n = rng.randint(1, 9)
    pool = digits if rng.random() < 0.8 else digits + others
    return "".join(rng.choice(pool) for _ in range(n))


def long():
    n = rng.randint(11, 20)
    s = "".join(rng.choice(digits if rng.random() < 0.7 else others) for _ in range(n))
    if rng.random() < 0.4:
        s = rng.choice(others) + s[1:]
    return s


def letters():
    s = list(valid() if rng.random() < 0.5 else bad_sum())
    for _ in range(rng.randint(1, 3)):
        s[rng.randrange(10)] = rng.choice(others)
    return "".join(s)


kinds = {"valid": valid, "sum": bad_sum, "zero": zero_sum, "short": short, "long": long, "letters": letters}
weights = {
    "random": {"valid": 3, "sum": 3, "zero": 1, "short": 2, "long": 2, "letters": 2},
    "valid": {"valid": 8, "sum": 1, "zero": 1, "short": 0, "long": 0, "letters": 0},
    "short": {"valid": 1, "sum": 1, "zero": 0, "short": 6, "long": 1, "letters": 1},
    "long": {"valid": 1, "sum": 1, "zero": 0, "short": 0, "long": 6, "letters": 1},
    "letters": {"valid": 1, "sum": 1, "zero": 0, "short": 0, "long": 2, "letters": 6},
    "zero": {"valid": 2, "sum": 1, "zero": 6, "short": 0, "long": 0, "letters": 0},
}[mode]
names = list(weights)
lines = [str(t)]
for _ in range(t):
    lines.append(kinds[rng.choices(names, [weights[n] for n in names])[0]]())
print("\n".join(lines))
