# Args: seed n [mode]. Prints one test: one line of n printable characters, no space at either end.
# Modes: random (default: both cases, digits, spaces, signs), between (many of the signs [ \ ] ^ _ `
#        whose codes sit between 'Z' and 'a'), spaces (many spaces between short words), letters (letters only),
#        nonletters (digits, spaces and signs only).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
lower = "abcdefghijklmnopqrstuvwxyz"
upper = lower.upper()
digits = "0123456789"
signs = "!?.,;:-'()@#&*/+=[]_^`{}|~\\\"$%<>"
if mode == "between":
    pools = [("[\\]^_`", 4), (upper, 2), (lower, 2), (" ", 1), (digits, 1)]
elif mode == "spaces":
    pools = [(lower, 3), (upper, 1), (" ", 3), (digits, 1)]
elif mode == "letters":
    pools = [(lower, 3), (upper, 2)]
elif mode == "nonletters":
    pools = [(digits, 3), (" ", 2), (signs, 3)]
else:
    pools = [(lower, 5), (upper, 3), (digits, 2), (" ", 2), (signs, 2)]
chars = [p for p, _ in pools]
weights = [w for _, w in pools]
out = []
for _ in range(n):
    out.append(rng.choice(rng.choices(chars, weights)[0]))
for end in (0, n - 1):
    while out[end] == " ":
        out[end] = rng.choice(rng.choices(chars, weights)[0])
print("".join(out))
