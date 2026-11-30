# Args: seed t minlen maxlen maxrun [alpha]. Prints one test: t words of small letters built from runs.
# Each word has minlen..maxlen letters, made of runs of 1..maxrun equal letters; two runs next to each
# other always have different letters. alpha: how many letters of the alphabet to use (default 26).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi, maxrun = map(int, args[:5])
alpha = int(args[5]) if len(args) > 5 else 26
rng = random.Random(seed)
ABC = "abcdefghijklmnopqrstuvwxyz"[:alpha]
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    parts = []
    size = 0
    prev = ""
    while size < n:
        c = rng.choice(ABC)
        if len(ABC) > 1:
            while c == prev:
                c = rng.choice(ABC)
        k = min(rng.randint(1, maxrun), n - size)
        parts.append(c * k)
        size += k
        prev = c
    lines.append("".join(parts))
print("\n".join(lines))
