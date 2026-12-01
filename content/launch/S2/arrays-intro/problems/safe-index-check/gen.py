# Args: seed n q maxv [mode]. Prints one test.
# Modes: random (default: k anywhere in -n-3..n+3), near (k is one of -1, 0, n-1, n, n+1),
#        valid (every k is a real index), far (k up to 10^6 away, both signs),
#        negative (every k is below 0), upper (k is n - 1 or n, the border at the top).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = [rng.randint(0, maxv) for _ in range(n)]
ks = []
for _ in range(q):
    if mode == "near":
        k = rng.choice((-1, 0, n - 1, n, n + 1))
    elif mode == "valid":
        k = rng.randint(0, n - 1)
    elif mode == "far":
        k = rng.randint(-10**6, 10**6)
    elif mode == "negative":
        k = rng.randint(-min(10**6, n + 5), -1)
    elif mode == "upper":
        k = rng.choice((n - 1, n))
    else:
        k = rng.randint(-n - 3, n + 3)
    ks.append(k)
lines = [str(n), " ".join(map(str, a)), str(q)]
lines.extend(map(str, ks))
print("\n".join(lines))
