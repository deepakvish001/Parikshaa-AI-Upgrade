# Args: seed t lo hi [mode]. lo and hi are digit lengths (1..19; length 19 means 10^18). Prints one test.
# Modes: random (default), equal (second ticket is the first one's digits shuffled, maybe with extra zeros),
#        lead (both tickets share every digit except the first one), nines (mostly 9s, big digit sums).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def number_of_length(length):
    if length >= 19:
        return 10**18
    digits = [str(rng.randint(1, 9))] + [str(rng.randint(0, 9)) for _ in range(length - 1)]
    return int("".join(digits))


def nines(length):
    length = min(length, 18)
    digits = [("9" if rng.random() < 0.8 else str(rng.randint(1, 9)))]
    digits += ["9" if rng.random() < 0.8 else str(rng.randint(0, 9)) for _ in range(length - 1)]
    return int("".join(digits))


def shuffled(n):
    digits = list(str(n))
    while len(digits) < 18 and rng.random() < 0.3:
        digits.append("0")
    rng.shuffle(digits)
    if digits[0] == "0":
        k = next(i for i, d in enumerate(digits) if d != "0")
        digits[0], digits[k] = digits[k], digits[0]
    return int("".join(digits))


lines = [str(t)]
for _ in range(t):
    la, lb = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "equal":
        a = number_of_length(min(la, 18))
        b = shuffled(a)
        if rng.random() < 0.5:
            a, b = b, a
    elif mode == "lead":
        length = min(la, 18)
        tail = "".join(str(rng.randint(0, 9)) for _ in range(length - 1))
        d1, d2 = rng.sample(range(1, 10), 2)
        a, b = int(str(d1) + tail), int(str(d2) + tail)
    elif mode == "nines":
        a, b = nines(la), nines(lb)
    else:
        a, b = number_of_length(la), number_of_length(lb)
    lines.append(f"{a} {b}")
print("\n".join(lines))
