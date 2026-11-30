# Args: seed length letters [mode]. Prints one word of the given length.
# letters = how many different letters to draw from ('a' onward), 1..26.
# Modes: random (default), same (one letter repeated), distinct (all letters different, needs
#        letters >= length), pal (a palindrome), runs (a few long runs of one letter).
import random
import sys

args = sys.stdin.readline().split()
seed, length, letters = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
alpha = "abcdefghijklmnopqrstuvwxyz"[:letters]
if mode == "same":
    w = rng.choice(alpha) * length
elif mode == "distinct":
    w = "".join(rng.sample(alpha, length))
elif mode == "pal":
    half = "".join(rng.choice(alpha) for _ in range((length + 1) // 2))
    w = half + half[: length // 2][::-1]
elif mode == "runs":
    w = ""
    while len(w) < length:
        w += rng.choice(alpha) * rng.randint(1, 4)
    w = w[:length]
else:
    w = "".join(rng.choice(alpha) for _ in range(length))
assert 1 <= len(w) <= 14
print(w)
