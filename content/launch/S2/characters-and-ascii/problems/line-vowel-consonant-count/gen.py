# Args: seed n [mode]. Prints one test: one line of n printable characters, no space at either end.
# Modes: random (default: letters of both cases, digits, spaces, signs),
#        capitals (mostly capital letters, many capital vowels), noletters (digits, spaces and signs only),
#        letters (letters only), spaces (many spaces and digits between short words).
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
if mode == "capitals":
    pools = [(upper, 5), ("AEIOU", 5), (lower, 1), (" ", 1)]
elif mode == "noletters":
    pools = [(digits, 3), (" ", 2), (signs, 3)]
elif mode == "letters":
    pools = [(lower, 3), (upper, 2)]
elif mode == "spaces":
    pools = [(lower, 2), (" ", 3), (digits, 2), ("aeiouAEIOU", 1)]
else:
    pools = [(lower, 5), (upper, 2), (digits, 1), (" ", 2), (signs, 1)]
chars = [p for p, _ in pools]
weights = [w for _, w in pools]
out = []
for _ in range(n):
    out.append(rng.choice(rng.choices(chars, weights)[0]))
for end in (0, n - 1):
    while out[end] == " ":
        out[end] = rng.choice(rng.choices(chars, weights)[0])
print("".join(out))
