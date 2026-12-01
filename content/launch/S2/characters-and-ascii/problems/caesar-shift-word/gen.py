# Args: seed n klo khi [mode]. Prints one test: a word of n lowercase letters and k in klo..khi.
# Modes: random (default), tail (only the letters u to z, so most of them wrap),
#        same (one letter repeated), alphabet (a to z again and again).
import random
import sys

args = sys.stdin.readline().split()
seed, n, klo, khi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "tail":
    word = "".join(rng.choice("uvwxyz") for _ in range(n))
elif mode == "same":
    word = rng.choice("abcdefghijklmnopqrstuvwxyz") * n
elif mode == "alphabet":
    word = "".join(chr(ord("a") + i % 26) for i in range(n))
else:
    word = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
k = rng.randint(klo, khi)
print(word)
print(k)
