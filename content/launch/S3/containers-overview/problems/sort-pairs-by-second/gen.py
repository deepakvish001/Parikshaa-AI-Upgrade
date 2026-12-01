# Args: seed n mode. Prints one test.
# Modes:
#   small    - order numbers from 1..100, days 1..5: many ties (for the brute force)
#   random   - order numbers anywhere in 1..10^9, days anywhere in 1..10^6
#   ties     - only 20 different days, so the order number decides most places
#   reverse  - order numbers go up while days go down: sorting by a gives the opposite order
#   tiesdesc - 50 different days, and inside each day the order numbers come in falling order
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    a_values = rng.sample(range(1, 101), n)
    pairs = [(a, rng.randint(1, 5)) for a in a_values]
elif mode == "ties":
    pairs = [(a, rng.randint(1, 20)) for a in rng.sample(range(1, 10 ** 9 + 1), n)]
elif mode == "reverse":
    a_values = sorted(rng.sample(range(1, 10 ** 9 + 1), n))
    days = sorted((rng.randint(1, 10 ** 6) for _ in range(n)), reverse=True)
    pairs = list(zip(a_values, days))
elif mode == "tiesdesc":
    pairs = [(a, rng.randint(1, 50)) for a in rng.sample(range(1, 10 ** 9 + 1), n)]
    pairs.sort(key=lambda p: -p[0])
else:
    pairs = [(a, rng.randint(1, 10 ** 6)) for a in rng.sample(range(1, 10 ** 9 + 1), n)]
lines = [str(n)] + [f"{a} {b}" for a, b in pairs]
print("\n".join(lines))
