# Args: seed t n vmax [mode]. Prints one test file with t tests of about n cards each, values 1..vmax.
# Modes: random (default), vary (each test has a random size from 1 to n), distinct (no value repeats),
#        triple (most repeated values appear 3 or more times), carry (every test reuses the same few values once,
#        so counts left over from an earlier test make them look repeated),
#        pairs (every value appears exactly twice, so every card is part of a repeat).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
shared = rng.sample(range(1, vmax + 1), min(vmax, max(1, n)))
for _ in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    if mode == "distinct":
        cards = rng.sample(range(1, vmax + 1), min(size, vmax))
    elif mode == "triple":
        pool = [rng.randint(1, vmax) for _ in range(max(1, size // 4))]
        cards = [rng.choice(pool) for _ in range(size)]
    elif mode == "pairs":
        half = rng.sample(range(1, vmax + 1), min(max(1, size // 2), vmax))
        cards = half + half
        rng.shuffle(cards)
    elif mode == "carry":
        cards = rng.sample(shared, min(size, len(shared)))
    else:
        cards = [rng.randint(1, vmax) for _ in range(size)]
    lines.append(str(len(cards)))
    lines.append(" ".join(map(str, cards)))
print("\n".join(lines))
