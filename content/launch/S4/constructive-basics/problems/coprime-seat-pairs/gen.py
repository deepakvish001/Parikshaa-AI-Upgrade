# Args: seed t total mode [cap]. Prints t quiz nights whose n values add up to exactly `total`
# (each n >= 1, and n <= cap when cap is given, so the brute force stays fast), each with x and y.
# Modes for the friends' tokens:
#   random  - x != y uniform in 1..2n
#   ok      - gcd 1 and different parity (an answer exists), either order
#   evenlow - like ok, and the smaller token is even (the case that needs the team 1, b + 1)
#   oddlow  - like ok, and the smaller token is odd (plain neighbour teams work)
#   oddodd  - both odd (gcd may be 1): -1 by parity
#   share   - different parity but a common factor (like 3 and 6): -1 by gcd
#   ends    - tokens at the ends, like 2 and 2n - 1, 1 and 2n, 2n and 2n - 1
#   mix     - each night picks one of the modes above
# n = 1 always gets 1 2 or 2 1 (the only possible friends' team).
import random
import sys
from math import gcd

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
cap = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)

assert t <= total and (not cap or total <= t * cap)
sizes = [1] * t
if cap:
    open_ = [i for i in range(t) if sizes[i] < cap]
    for _ in range(total - t):
        i = rng.choice(open_)
        sizes[i] += 1
        if sizes[i] == cap:
            open_.remove(i)
else:
    extra = total - t
    cuts = sorted(rng.randint(0, extra) for _ in range(t - 1))
    for i, (a, b) in enumerate(zip([0] + cuts, cuts + [extra])):
        sizes[i] += b - a


def try_pick(n, md):
    m = 2 * n
    for _ in range(200):
        x, y = rng.randint(1, m), rng.randint(1, m)
        if x == y:
            continue
        a, b = min(x, y), max(x, y)
        good = gcd(x, y) == 1 and (x + y) % 2 == 1
        if md == "random":
            return x, y
        if md == "ok" and good:
            return x, y
        if md == "evenlow" and good and a % 2 == 0:
            return x, y
        if md == "oddlow" and good and a % 2 == 1:
            return x, y
        if md == "oddodd" and x % 2 == 1 and y % 2 == 1:
            return x, y
        if md == "share" and (x + y) % 2 == 1 and gcd(x, y) > 1:
            return x, y
    return None


def pick(n, md):
    if md == "mix":
        md = rng.choice(["random", "ok", "evenlow", "oddlow", "oddodd", "share", "ends"])
    if n == 1:
        return rng.choice([(1, 2), (2, 1)])
    if md == "ends":
        x, y = rng.choice([(2, 2 * n - 1), (1, 2 * n), (2 * n, 2 * n - 1), (2 * n - 1, 2), (2 * n, 1)])
        return (x, y) if rng.random() < 0.5 else (y, x)
    r = try_pick(n, md)
    if r is None:
        r = try_pick(n, "random")
    return r


print(t)
lines = []
for n in sizes:
    x, y = pick(n, mode)
    lines.append(f"{n} {x} {y}")
print("\n".join(lines))
