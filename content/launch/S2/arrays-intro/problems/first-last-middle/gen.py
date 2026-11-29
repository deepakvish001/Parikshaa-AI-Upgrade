# Args: seed t nlo nhi lo hi [mode]. Prints one test with t class lists.
# Each list has n marks, nlo <= n <= nhi, each mark in lo..hi. Pick args with t * nhi <= 100000.
# Modes: random (default), even (every n is even, so the two middle boxes differ),
#        unique (the middle mark is different from every other mark of its list, when lo < hi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "even" and n % 2 == 1:
        n = n + 1 if n + 1 <= nhi else n - 1
    marks = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "unique" and lo < hi:
        mid = (n - 1) // 2
        marks = [rng.randint(lo, hi - 1) for _ in range(n)]
        marks[mid] = hi
    lines.append(str(n))
    lines.append(" ".join(map(str, marks)))
print("\n".join(lines))
