# Args: seed t n mode. Prints one input: t tests of n tasks each (mode "varied": 1..n each).
# The caller keeps t * n <= 50000.
# Modes:
#   random - times 1..10^9
#   small  - times 1..9 (many ties)
#   digits - times 1..2000, so the numbers have 1 to 4 digits ("10" < "9" as text)
#   ties   - only 3 different times, each repeated many times
#   big    - times near 10^9: finish times pass 2^31 after 3 tasks
#   same   - every time equal
#   desc   - times in decreasing order
#   varied - every test has its own n from 1 to n, times 1..30
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
V = 10**9


def test(m):
    if mode == "small":
        return [rng.randint(1, 9) for _ in range(m)]
    if mode == "digits":
        return [rng.choice([rng.randint(1, 9), rng.randint(10, 99), rng.randint(100, 2000)]) for _ in range(m)]
    if mode == "ties":
        vals = [rng.randint(1, V) for _ in range(3)]
        return [rng.choice(vals) for _ in range(m)]
    if mode == "big":
        return [rng.randint(V - 1000, V) for _ in range(m)]
    if mode == "same":
        v = rng.randint(1, V)
        return [v] * m
    if mode == "desc":
        return sorted((rng.randint(1, V) for _ in range(m)), reverse=True)
    if mode == "varied":
        return [rng.randint(1, 30) for _ in range(m)]
    return [rng.randint(1, V) for _ in range(m)]


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "varied" else n
    lines.append(str(m))
    lines.append(" ".join(map(str, test(m))))
print("\n".join(lines))
