# Args: seed hi [mode]. Prints "a b c" with 1 <= a, b, c <= hi (1 <= hi <= 2000000000).
# Modes: any (default), tri (a real triangle), equal (2 or 3 sides equal), flat (two sides add up to the third),
# bigsum (two sides near hi, so their sum passes 2^31 - 1 when hi is large).
import random
import sys

args = sys.stdin.readline().split()
seed, hi = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "any"
rng = random.Random(seed)

if mode == "tri":
    a = rng.randint(1, hi)
    b = rng.randint(1, hi)
    c = rng.randint(abs(a - b) + 1, min(a + b - 1, hi))
elif mode == "equal":
    x = rng.randint(1, hi)
    y = rng.randint(1, hi)
    kind = rng.randint(0, 3)
    a, b, c = [(x, x, x), (x, x, y), (x, y, x), (y, x, x)][kind]
elif mode == "flat":
    a = rng.randint(1, hi // 2)
    b = rng.randint(1, hi - a)
    c = a + b
    a, b, c = rng.choice([(a, b, c), (a, c, b), (c, a, b)])
elif mode == "bigsum":
    a = rng.randint(hi - 1000, hi)
    b = rng.randint(hi - 1000, hi)
    c = rng.randint(1, hi)
    a, b, c = rng.choice([(a, b, c), (a, c, b), (c, a, b)])
else:
    a, b, c = rng.randint(1, hi), rng.randint(1, hi), rng.randint(1, hi)
print(a, b, c)
