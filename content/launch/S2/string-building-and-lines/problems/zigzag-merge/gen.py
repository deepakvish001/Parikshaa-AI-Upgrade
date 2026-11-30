# Args: seed t lo hi [mode]. Prints one test: t pairs of lowercase words (sum of all lengths <= 800000).
# Modes: random (default: each length in lo..hi), equal (a and b have the same length),
#        alonger (a is longer), blonger (b is longer), huge (every a has length lo and every b length hi),
#        few (only letters a and b, so mistakes are easy to see).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
BUDGET = 800000
used = 0
alpha = "ab" if mode == "few" else "abcdefghijklmnopqrstuvwxyz"


def word(n):
    return "".join(rng.choice(alpha) for _ in range(n))


lines = [str(t)]
for k in range(t):
    if mode == "huge":
        la, lb = lo, hi
    else:
        la, lb = rng.randint(lo, hi), rng.randint(lo, hi)
        if mode == "equal":
            lb = la
        elif mode == "alonger" and la <= lb:
            la, lb = lb + 1, max(1, la - (la == lb))
        elif mode == "blonger" and lb <= la:
            la, lb = max(1, lb - (la == lb)), la + 1
    left = BUDGET - used - 2 * (t - k - 1)
    while la + lb > left:
        if la >= lb:
            la -= 1
        else:
            lb -= 1
    la, lb = max(1, la), max(1, lb)
    used += la + lb
    lines.append(word(la) + " " + word(lb))
print("\n".join(lines))
