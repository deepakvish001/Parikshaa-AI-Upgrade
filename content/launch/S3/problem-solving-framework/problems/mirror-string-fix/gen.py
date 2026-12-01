# Args: seed n mode. Prints one test: n, then a string of n lowercase letters.
# Modes:
#   random - any letters a to z
#   two    - only the letters a and b (many equal pairs)
#   pal    - already a palindrome (0 changes)
#   near   - a palindrome with about 1 position in 20 changed
#   right  - every differing pair has the smaller letter on the right
#   zmid   - like random, but the middle letter (odd n) is z
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = string.ascii_lowercase
if mode == "two":
    s = [rng.choice("ab") for _ in range(n)]
elif mode in ("pal", "near"):
    s = [rng.choice(L) for _ in range(n)]
    for i in range(n // 2):
        s[n - 1 - i] = s[i]
    if mode == "near":
        for i in range(n):
            if rng.random() < 0.05:
                s[i] = rng.choice(L)
elif mode == "right":
    s = [rng.choice(L) for _ in range(n)]
    for i in range(n // 2):
        a, b = sorted((s[i], s[n - 1 - i]))
        s[i], s[n - 1 - i] = b, a
else:
    s = [rng.choice(L) for _ in range(n)]
if mode == "zmid" and n % 2 == 1:
    s[n // 2] = "z"
print(n)
print("".join(s))
