# Args: seed t n [mode]. Prints one test file with t rosters of n names each.
# Modes: big (default: k anywhere in 0..10^18), small (k from 0 to 3n), multiple (k is a multiple of n,
#        so the roster does not move), vary (each roster has a random size from 1 to n, k big),
#        right (every direction is R, k big), long (names of 10 letters, k big).
import random
import sys

POOL = ["Aarav", "Bhavna", "Chirag", "Deepa", "Eshan", "Fatima", "Gaurav", "Harini", "Imran", "Jyoti",
        "Kabir", "Lata", "Manav", "Nandini", "Omkar", "Pooja", "Qasim", "Ritika", "Sahil", "Tanvi",
        "Utkarsh", "Varsha", "Waseem", "Yamini", "Zubin", "Anu", "Om", "Jo", "Raj", "Siddharth"]

args = sys.stdin.readline().split()
seed, t, n = map(int, args[:3])
mode = args[3] if len(args) > 3 else "big"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(10)).capitalize()
    return rng.choice(POOL)


lines = [str(t)]
for _ in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    if mode == "small":
        k = rng.randint(0, 3 * size)
    elif mode == "multiple":
        k = size * rng.randint(0, 10**18 // size)
    else:
        k = rng.randint(0, 10**18)
    d = "R" if mode == "right" else rng.choice("LR")
    lines.append(f"{size} {k} {d}")
    lines.append(" ".join(name() for _ in range(size)))
print("\n".join(lines))
