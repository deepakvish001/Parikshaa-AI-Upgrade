# Args: seed t nmin nmax lo hi [mode]. Prints one test with t days, each of nmin..nmax readings in lo..hi.
# Modes: random (default), none (no reading below 0, many zeros),
#        late (zeros and positives first, negatives only near the end),
#        many (several negatives after the first one, so first and last differ).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def positive():
    return 0 if rng.random() < 0.3 else rng.randint(1, max(1, hi))


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    if mode == "none":
        a = [positive() for _ in range(n)]
    elif mode == "late":
        a = [positive() for _ in range(n)]
        start = max(0, n - 1 - rng.randint(0, 3))
        for j in range(start, n):
            if rng.random() < 0.7:
                a[j] = rng.randint(lo, -1)
    elif mode == "many":
        a = [positive() for _ in range(n)]
        for j in range(n):
            if rng.random() < 0.4:
                a[j] = rng.randint(lo, -1)
    else:
        a = [rng.randint(lo, hi) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
