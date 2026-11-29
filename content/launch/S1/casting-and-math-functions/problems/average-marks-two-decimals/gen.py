# Args: seed lo hi [mode]. Prints "a b c", 3 marks in lo..hi.
# Modes: range (default, each mark any value in lo..hi), max (all hi), min (all lo),
# edges (each mark is lo or hi), left (the sum leaves 1 or 2 when divided by 3).
# The exact average is sum / 3, so its 3rd decimal is 0, 3 or 6: never a rounding tie.
# The loop below still rejects a tie, so the generator stays safe if the rules change.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)


def tie(s):
    # exact value s / 3 with 3 decimals is s * 1000 / 3; a tie is ...5 with nothing after it
    return (s * 1000) % 3 == 0 and (s * 1000 // 3) % 10 == 5


while True:
    if mode == "max":
        m = [hi, hi, hi]
    elif mode == "min":
        m = [lo, lo, lo]
    elif mode == "edges":
        m = [rng.choice([lo, hi]) for _ in range(3)]
    else:
        m = [rng.randint(lo, hi) for _ in range(3)]
        if mode == "left" and sum(m) % 3 == 0:
            continue
    if not tie(sum(m)):
        break
print(*m)
