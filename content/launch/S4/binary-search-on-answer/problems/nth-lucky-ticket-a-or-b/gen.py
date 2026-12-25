# Args: seed q nmax vmax mode. Prints one test: q, then q lines "n a b".
# n is random in 1..nmax (on a log scale, so small and large n both appear) unless the mode says so.
# Size note: 2 * 10^4 rounds of 3 numbers up to 10 digits are about 620 KB, under the 900 KB cap,
# so the stated limits fit in one test.
# mode:
#   rand    - a, b random in 1..vmax
#   coprime - a and b are neighbours (v and v - 1), so lcm = a * b is as large as it gets
#   same    - a = b
#   divides - b is a multiple of a (or the other way round): every multiple of the larger is shared
#   big     - n = nmax and a, b in vmax - 100..vmax: answers near nmax * vmax
#   tiny    - a, b in 1..3: many lucky tickets, answers close to n
#   mix     - each round picks one of the modes above
#   gcd     - a = g * x, b = g * y with a large g: lcm is far below a * b
#   shared  - like gcd with small x, y, and the n-th lucky ticket is a multiple of the lcm or right next to it
import random
import sys
from math import gcd

args = sys.stdin.readline().split()
seed, q, nmax, vmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
MODES = ["rand", "coprime", "same", "divides", "big", "tiny"]


def one(m):
    n = max(1, min(nmax, int(round(nmax ** rng.random()))))
    if m == "rand":
        a, b = rng.randint(1, vmax), rng.randint(1, vmax)
    elif m == "coprime":
        v = rng.randint(max(2, vmax // 2), vmax)
        a, b = v, v - 1
    elif m == "same":
        a = rng.randint(1, vmax)
        b = a
    elif m == "divides":
        a = rng.randint(1, max(1, vmax // 10))
        b = a * rng.randint(1, max(1, vmax // a))
    elif m == "big":
        n = nmax
        a, b = rng.randint(max(1, vmax - 100), vmax), rng.randint(max(1, vmax - 100), vmax)
    elif m == "tiny":
        a, b = rng.randint(1, 3), rng.randint(1, 3)
    elif m in ("gcd", "shared"):
        top = max(2, min(1000, vmax))
        x, y = rng.randint(1, top), rng.randint(1, top)
        d = gcd(x, y)
        x, y = x // d, y // d
        g = rng.randint(max(1, vmax // max(x, y) // 2), max(1, vmax // max(x, y)))
        a, b = g * x, g * y
        if m == "shared":
            per = x + y - 1
            n = max(1, min(nmax, per * rng.randint(1, max(1, nmax // per)) + rng.choice([-1, 0, 0, 1])))
    else:
        raise SystemExit("unknown mode " + m)
    if rng.random() < 0.5:
        a, b = b, a
    return n, a, b


lines = [str(q)]
for _ in range(q):
    m = rng.choice(MODES) if mode == "mix" else mode
    n, a, b = one(m)
    lines.append(f"{n} {a} {b}")
sys.stdout.write("\n".join(lines) + "\n")
