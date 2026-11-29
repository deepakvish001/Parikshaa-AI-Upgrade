# Args: seed t len [mode]. Prints one test file with t tickets.
# Modes: random (default: each ticket has 1..len digits), fixed (each has exactly len digits),
#        zero (about a third of the tickets are 0), nines (tickets of 9s only), small (at most 18 digits),
#        mixed (short and long tickets mixed, some zeros).
import random
import sys

args = sys.stdin.readline().split()
seed, t, length = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def ticket(size):
    return str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(size - 1))


lines = [str(t)]
for _ in range(t):
    if mode == "fixed":
        s = ticket(length)
    elif mode == "zero":
        s = "0" if rng.random() < 0.35 else ticket(rng.randint(1, length))
    elif mode == "nines":
        s = "9" * rng.randint(1, length)
    elif mode == "small":
        s = ticket(rng.randint(1, min(18, length)))
    elif mode == "mixed":
        r = rng.random()
        s = "0" if r < 0.1 else ticket(rng.randint(1, 3) if r < 0.5 else rng.randint(1, length))
    else:
        s = ticket(rng.randint(1, length))
    lines.append(s)
print("\n".join(lines))
