# Args: seed n lo hi [mode]. Prints one test: n weights in lo..hi and the dal amount x.
# Modes: hit (default: x is the result of one random placing, so at least one way exists),
#        miss (x random in 1..sum of weights), equal (every weight is lo; x is lo times 1..3),
#        ternary (weights 1, 3, 9, ...: exactly one way for every x up to half their sum),
#        even (even weights, odd x: no way), all (x is the sum: every weight on the right pan),
#        few (weights from {lo, 2lo, 3lo}: many placings share a sum).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "hit"
rng = random.Random(seed)

if mode == "equal":
    w = [lo] * n
elif mode == "ternary":
    w = [3 ** i for i in range(n)]
elif mode == "even":
    w = [2 * rng.randint((lo + 1) // 2, hi // 2) for _ in range(n)]
elif mode == "few":
    w = [lo * rng.randint(1, 3) for _ in range(n)]
else:
    w = [rng.randint(lo, hi) for _ in range(n)]
total = sum(w)

if mode == "equal":
    x = lo * rng.randint(1, min(3, n))
elif mode == "ternary":
    x = rng.randint(1, (3 ** n - 1) // 2)
elif mode == "even":
    x = 2 * rng.randint(0, total // 2 - 1) + 1
elif mode == "all":
    x = total
elif mode == "miss":
    x = rng.randint(1, total)
else:
    x = 0
    while x < 1:
        x = sum(v * rng.choice((1, -1, 0)) for v in w)
print(n, x)
print(" ".join(map(str, w)))
