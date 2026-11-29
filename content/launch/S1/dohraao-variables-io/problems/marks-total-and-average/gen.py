# Args: seed lo hi [mode]. Prints 5 marks, each in lo..hi.
# Modes: range (default), same (all 5 marks equal).
# The average total / 5 is always a whole number of hundredths (total * 20), so it is never a rounding tie
# at 2 decimals. The tie check below is kept anyway, as the rule for every decimal answer asks.
import random
import sys


def tie(total):
    return (total * 1000) % 5 == 0 and (total * 1000 // 5) % 10 == 5


args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
while True:
    if mode == "same":
        marks = [rng.randint(lo, hi)] * 5
    else:
        marks = [rng.randint(lo, hi) for _ in range(5)]
    if not tie(sum(marks)):
        break
print(" ".join(str(x) for x in marks))
